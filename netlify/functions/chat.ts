import type { Config, Context } from "@netlify/functions";
import { createChatHandler } from "../../server/chat/handler.ts";
import { generate } from "../../server/chat/providers/index.ts";

const handle = createChatHandler(generate);

export default (req: Request, context: Context) => handle(req, context.ip);

export const config: Config = {
  path: "/api/chat",
  // Netlify blocks a visitor after 10 messages in a minute, before this code runs.
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
