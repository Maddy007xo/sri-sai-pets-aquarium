import { cleanReply, detectLang, isEnquiry, redact } from "./guard.ts";
import { shopPhone } from "./knowledge.generated.ts";
import { MARKER, replySchema, systemPrompt } from "./prompt.ts";
import type { ChatTurn, Generate } from "./providers/types.ts";
import { enquiryReply, isEnquiryReply, unsure } from "./replies.ts";

export const LIMITS = { message: 500, reply: 1000, userTurns: 20, body: 150_000, sentToAi: 12, perMinute: 10, timeoutMs: 12_000 };

export interface ChatResponse {
  reply?: string;
  /** "enquiry": show the callback form, phone and WhatsApp. "contact": offer them quietly. */
  action?: "enquiry" | "contact";
  error?: "bad_request" | "too_long" | "conversation_limit" | "rate_limit" | "unavailable";
}

const json = (body: ChatResponse, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

function parseTurns(value: unknown): ChatTurn[] | null {
  const list = (value as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list) || !list.length || list.length > LIMITS.userTurns * 2 + 10) return null;
  const turns: ChatTurn[] = [];
  for (const m of list) {
    if (typeof m?.text !== "string" || !m.text.trim() || (m.role !== "user" && m.role !== "assistant")) return null;
    turns.push({ role: m.role, text: m.text.trim() });
  }
  return turns.at(-1)!.role === "user" ? turns : null;
}

/**
 * The chat endpoint, independent of host and AI service.
 * Netlify adds its own rate limit in front (netlify/functions/chat.ts); the
 * in-memory one here is a second line and covers local runs.
 */
export function createChatHandler(generate: Generate) {
  const hits = new Map<string, number[]>();

  const limited = (ip: string) => {
    const now = Date.now();
    if (hits.size > 5000) hits.clear();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
    if (recent.length >= LIMITS.perMinute) return true;
    hits.set(ip, [...recent, now]);
    return false;
  };

  return async (req: Request, ip = "unknown"): Promise<Response> => {
    if (req.method !== "POST") return json({ error: "bad_request" }, 405);
    // Only our own pages may use the endpoint from a browser.
    const origin = req.headers.get("origin");
    const hosts = [req.headers.get("host"), new URL(req.url).host];
    if (origin && !hosts.some((h) => h && (origin === `https://${h}` || origin === `http://${h}`))) return json({ error: "bad_request" }, 403);
    if (limited(ip)) return json({ error: "rate_limit" }, 429);

    const raw = await req.text();
    if (raw.length > LIMITS.body) return json({ error: "too_long" }, 413);
    let turns: ChatTurn[] | null = null;
    try {
      turns = parseTurns(JSON.parse(raw));
    } catch {
      // handled below
    }
    if (!turns) return json({ error: "bad_request" }, 400);
    if (turns.some((t) => t.text.length > (t.role === "user" ? LIMITS.message : LIMITS.reply))) return json({ error: "too_long" }, 413);
    if (turns.filter((t) => t.role === "user").length > LIMITS.userTurns) return json({ error: "conversation_limit" }, 429);

    const question = turns.at(-1)!.text;
    const lang = detectLang(question);
    const answers = turns.filter((t) => t.role === "assistant");
    const earlier = answers.filter((t) => isEnquiryReply(t.text)).length;
    const lastAnswer = answers.at(-1)?.text ?? "";
    const enquiry = () => json({ reply: enquiryReply(lang, earlier), action: "enquiry" });

    if (isEnquiry(question, isEnquiryReply(lastAnswer))) return enquiry();

    let recent = turns.slice(-LIMITS.sentToAi);
    while (recent[0].role !== "user") recent = recent.slice(1);
    try {
      const out = await generate({
        system: systemPrompt,
        turns: recent.map((t) => ({ ...t, text: t.role === "user" ? redact(t.text) : t.text })),
        schema: replySchema,
        signal: AbortSignal.timeout(LIMITS.timeoutMs),
      });
      const parsed = JSON.parse(out) as { topic?: unknown; reply?: unknown };
      if (parsed.topic === "enquiry") return enquiry();
      const reply = typeof parsed.reply === "string" ? cleanReply(parsed.reply, shopPhone, MARKER) : null;
      if (!reply) return json({ reply: unsure[lang], action: "contact" });
      return json(parsed.topic === "unsure" ? { reply, action: "contact" } : { reply });
    } catch (e) {
      // The provider's message never contains the key or the customer's text.
      console.error("chat: AI unavailable:", e instanceof Error ? e.message : e);
      return json({ error: "unavailable" }, 503);
    }
  };
}
