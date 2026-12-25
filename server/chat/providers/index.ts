import { gemini } from "./gemini.ts";
import { openAiCompatible } from "./openai-compatible.ts";
import type { Generate } from "./types.ts";

const providers: Record<string, Generate> = { gemini, "openai-compatible": openAiCompatible };

/** The AI in use, chosen by the AI_PROVIDER environment variable (default: gemini). */
export const generate: Generate = (input) => {
  const name = process.env.AI_PROVIDER || "gemini";
  const provider = providers[name];
  if (!provider) throw new Error(`Unknown AI_PROVIDER "${name}"`);
  return provider(input);
};
