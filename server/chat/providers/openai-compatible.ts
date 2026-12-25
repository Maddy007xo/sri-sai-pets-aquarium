import type { Generate } from "./types.ts";

/**
 * Any service with an OpenAI-style chat endpoint (Groq, OpenRouter, OpenAI…).
 * Set AI_PROVIDER=openai-compatible, AI_BASE_URL, AI_API_KEY and AI_MODEL.
 */
export const openAiCompatible: Generate = async ({ system, turns, schema, signal }) => {
  const { AI_BASE_URL: base, AI_API_KEY: key, AI_MODEL: model } = process.env;
  if (!base || !key || !model) throw new Error("AI_BASE_URL, AI_API_KEY and AI_MODEL must all be set");
  const res = await fetch(`${base.replace(/\/+$/, "")}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    signal,
    body: JSON.stringify({
      model,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: `${system}\n\nReply only with JSON matching this schema: ${JSON.stringify(schema)}` },
        ...turns.map((t) => ({ role: t.role, content: t.text })),
      ],
    }),
  });
  if (!res.ok) throw new Error(`AI service ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error("AI service returned no text");
  return text;
};
