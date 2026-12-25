/**
 * Local preview of the production build (used by `npm run preview` and the
 * Playwright suite). Behaves like Netlify's static hosting:
 *   /pets        → build/client/pets/index.html
 *   /404.html    → served with status 404 for unknown paths
 *
 * Each file is read in full and closed immediately (no long-lived streams),
 * which avoids Windows "EMFILE: too many open files" crashes under the
 * image-heavy, parallel test load that the previous static server hit.
 *
 * Text files (HTML, JS, CSS, XML, SVG…) are Brotli/gzip-compressed like on
 * Netlify, so local Lighthouse measurements match production transfer sizes.
 */
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";
import { localBackend } from "../dev/local-backend.ts";

const ROOT = resolve("build/client");
const PORT = Number(process.env.PORT) || Number(process.argv[process.argv.indexOf("-l") + 1]) || 4173;

const COMPRESSIBLE = /^(text\/|application\/(json|xml|javascript)|image\/svg)/;
const cache = new Map(); // compressed bodies, keyed by file + encoding

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

async function isFile(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

/** Resolves a URL path to a file inside ROOT, Netlify-style. */
async function locate(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, "");
  const base = join(ROOT, clean);
  if (!base.startsWith(ROOT)) return null; // no path traversal
  for (const candidate of [base, join(base, "index.html"), `${base}.html`]) {
    if (await isFile(candidate)) return candidate;
  }
  return null;
}

/** Reads a file, retrying briefly if the OS is momentarily out of handles. */
async function read(file, tries = 5) {
  try {
    return await readFile(file);
  } catch (e) {
    if ((e.code === "EMFILE" || e.code === "ENFILE") && tries > 0) {
      await new Promise((r) => setTimeout(r, 50));
      return read(file, tries - 1);
    }
    throw e;
  }
}

createServer(async (req, res) => {
  try {
    if (await localBackend(req, res)) return;
    const path = new URL(req.url, "http://localhost").pathname;
    const file = await locate(path);
    const target = file ?? join(ROOT, "404.html");
    const type = TYPES[extname(target).toLowerCase()] ?? "application/octet-stream";
    let body = await read(target);
    const headers = { "Content-Type": type, "Cache-Control": "no-cache", Vary: "Accept-Encoding" };
    const accept = String(req.headers["accept-encoding"] ?? "");
    const encoding = COMPRESSIBLE.test(type) ? (/\bbr\b/.test(accept) ? "br" : /\bgzip\b/.test(accept) ? "gzip" : null) : null;
    if (encoding) {
      const key = `${target}:${encoding}`;
      if (!cache.has(key)) {
        cache.set(key, encoding === "br" ? brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }) : gzipSync(body, { level: 9 }));
      }
      body = cache.get(key);
      headers["Content-Encoding"] = encoding;
    }
    headers["Content-Length"] = body.length;
    res.writeHead(file ? 200 : 404, headers);
    res.end(req.method === "HEAD" ? undefined : body);
  } catch (e) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end(String(e?.message ?? e));
  }
}).listen(PORT, () => console.log(`preview: http://localhost:${PORT} (build/client)`));
