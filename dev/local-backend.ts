/**
 * Stand-in for Netlify on your own computer (npm run dev / npm run preview):
 *  • /api/chat runs the real chat function code with the key from .env;
 *  • callback enquiries are appended to .enquiries.local.jsonl instead of
 *    Netlify Forms, so you can see exactly what would be sent.
 * Not part of the deployed site.
 */
import { appendFileSync, existsSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import { createChatHandler } from "../server/chat/handler.ts";
import { generate } from "../server/chat/providers/index.ts";

if (existsSync(".env")) process.loadEnvFile(".env");
const chat = createChatHandler(generate);

const read = async (req: IncomingMessage) => {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  return Buffer.concat(chunks).toString("utf8");
};

/** Handles the request and returns true, or returns false to let the page server do it. */
export async function localBackend(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
  const path = (req.url ?? "/").split("?")[0];
  if (path === "/api/chat") {
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) if (typeof v === "string") headers.set(k, v);
    const body = req.method === "POST" ? await read(req) : undefined;
    const out = await chat(new Request(`http://${req.headers.host ?? "localhost"}${path}`, { method: req.method, headers, body }), "local");
    res.writeHead(out.status, Object.fromEntries(out.headers));
    res.end(await out.text());
    return true;
  }
  if (path === "/enquiry-form.html" && req.method === "POST") {
    const fields = Object.fromEntries(new URLSearchParams(await read(req)));
    if (!fields["bot-field"]) appendFileSync(".enquiries.local.jsonl", `${JSON.stringify({ at: new Date().toISOString(), ...fields })}\n`);
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("ok");
    return true;
  }
  return false;
}
