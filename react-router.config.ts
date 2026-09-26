import type { Config } from "@react-router/dev/config";
import { navRoutes } from "./app/config/navigation";

/**
 * Static, front-end only site (no server in V1).
 * Every page is pre-rendered to HTML at build time so search engines and
 * social previews see real content. Output: build/client (Netlify publish dir).
 */
export default {
  ssr: false,
  prerender: ["/", "/design-system", "/404", ...navRoutes.map((r) => r.path)],
} satisfies Config;
