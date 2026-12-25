import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { imagetools } from "vite-imagetools";

/**
 * Images imported with `?responsive` are turned into a <picture>-ready object:
 * AVIF + WebP + JPEG at several widths. See app/content/media.ts.
 * Add `&maxw=640` for small source photos (e.g. Instagram frames) so they are
 * never upscaled.
 */
// 360 serves small cards on phones and 1280 fills the 1080→1600 gap (Phase 7,
// lossless: it is only chosen where 1600 was more than needed). The rest is kept as
// tuned for the hero LCP in Phase 1 — a finer ladder picked larger hero files.
// 2400 is only kept for full-width heroes (non-hero photos use `maxw=1600`).
const RESPONSIVE_WIDTHS = [360, 480, 768, 1080, 1280, 1600, 2400];

/** Runs the chat function and callback form locally (npm run dev only). */
const localBackendPlugin: Plugin = {
  name: "local-backend",
  apply: "serve",
  async configureServer(server) {
    const { localBackend } = await import("./dev/local-backend.ts");
    server.middlewares.use((req, res, next) => {
      localBackend(req, res).then((done) => (done ? undefined : next()), next);
    });
  },
};

export default defineConfig({
  plugins: [
    imagetools({
      defaultDirectives: (url) => {
        if (url.searchParams.has("responsive")) {
          const max = Number(url.searchParams.get("maxw")) || Infinity;
          const widths = RESPONSIVE_WIDTHS.filter((w) => w < max);
          if (Number.isFinite(max)) widths.push(max);
          return new URLSearchParams({
            w: widths.join(";"),
            format: "avif;webp;jpg",
            quality: "55",
            as: "picture",
          });
        }
        return new URLSearchParams();
      },
    }),
    localBackendPlugin,
    tailwindcss(),
    reactRouter(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  // Canonical site URL: an explicit VITE_SITE_URL wins; on Netlify, fall back to
  // the site's primary URL (`URL`, provided during Netlify builds).
  define: {
    "import.meta.env.VITE_SITE_URL": JSON.stringify(process.env.VITE_SITE_URL || process.env.URL || ""),
  },
});
