import { chat } from "~/content/en/chat";

export type Action = "enquiry" | "contact";
export type ErrorCode = keyof typeof chat.errors;

export interface Item {
  id: number;
  from: "user" | "noah";
  text: string;
  /** Show Call / WhatsApp / callback under this message. */
  contact?: boolean;
  /** Shown to the customer only; not part of the conversation sent to the AI. */
  local?: boolean;
}

export interface Draft {
  name: string;
  mobile: string;
  lookingFor: string;
  callTime: string;
  consent: boolean;
}

/** Lives in NoahChat, so closing and reopening the window keeps the chat. */
export interface Session {
  id: number;
  items: Item[];
  busy: boolean;
  form: Draft | null;
  /** The form opens by itself once at most; after that only when asked for. */
  formOffered: boolean;
  usedQuick: string[];
  /** What the customer last asked the team about. */
  about: string;
  ended: boolean;
}

export const MAX_MESSAGE = 500;
export const MAX_USER_TURNS = 20;

let nextId = 1;
export const newId = () => nextId++;

export const newSession = (): Session => ({
  id: newId(),
  items: [],
  busy: false,
  form: null,
  formOffered: false,
  usedQuick: [],
  about: "",
  ended: false,
});

export const newDraft = (lookingFor: string): Draft => ({ name: "", mobile: "", lookingFor, callTime: chat.form.callTimes[0], consent: false });

/** Short summary sent with an enquiry: what the customer asked, newest last. */
export function summarise(items: Item[]): string {
  const quick: string[] = Object.values(chat.quick);
  return items
    .filter((i) => i.from === "user" && !quick.includes(i.text))
    .slice(-5)
    .map((i) => `Customer asked: ${i.text.length > 140 ? `${i.text.slice(0, 139)}…` : i.text}`)
    .join("\n");
}

interface ApiReply {
  reply?: string;
  action?: Action;
  error?: string;
}

export async function askNoah(items: Item[]): Promise<{ reply: string; action?: Action } | { error: ErrorCode }> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: items.filter((i) => !i.local).map((i) => ({ role: i.from === "user" ? "user" : "assistant", text: i.text })) }),
      signal: AbortSignal.timeout(20_000),
    });
    if (res.status === 429) {
      // Netlify's own limiter answers 429 without our JSON body.
      const body = (await res.json().catch(() => ({}))) as ApiReply;
      return { error: body.error === "conversation_limit" ? "conversation_limit" : "rate_limit" };
    }
    const body = (await res.json()) as ApiReply;
    if (res.ok && body.reply) return { reply: body.reply, action: body.action };
    return { error: body.error === "too_long" ? "too_long" : "unavailable" };
  } catch {
    return { error: "unavailable" };
  }
}
