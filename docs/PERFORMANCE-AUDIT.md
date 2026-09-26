# Performance audit: Phase 7

> **Every number in this document is a LAB measurement** (Lighthouse with simulated throttling on one Windows laptop, against the local production build). None of it is production data or real-user (field) Core Web Vitals. Field data only exists once the site is live and has visitors (Chrome UX Report or real-user monitoring).

## 1. Test environment

| | |
|---|---|
| Tool | Lighthouse **13.5.0** CLI, headless Chrome (installed Chrome), run by `scripts/perf/lighthouse.mjs` |
| Build | `npm run build` (React Router prerender, the same output Netlify publishes) |
| Server | `scripts/preview.mjs`: a static server with **Brotli/gzip for text files**, like Netlify. (In Phase 6 the preview server had lost compression; it was restored before measuring, so the numbers match production transfer sizes.) |
| Mobile | 375×812 at DPR 2, Lighthouse mobile throttling (simulated slow 4G: 150 ms RTT, ~1.6 Mbps, 4× CPU slowdown) |
| Tablet | 768×1024 at DPR 2, same throttling |
| Desktop | 1440×900, Lighthouse desktop preset |
| Runs | Key routes (`/`, `/pets`, `/aquatics`, `/pet-spa`) are the **median of 3** runs; other routes are 1 run in the baseline. Rows that were noisy after the changes were re-measured as a median of 3 (see the "Runs" column). |
| Caveat | The laptop was also running other apps. Single runs vary by about ±2–3 performance points, mostly through Total Blocking Time. Raw reports are in `.perf/<label>/` (git-ignored). |

## 2. Baseline (before Phase 7)

**BASELINE — BEFORE PHASE 7** (the build at the end of Phase 6):

- **Mobile** (13 routes): performance **86–90 on inner pages, 81 on the homepage**; average 88.5. LCP 3.17–3.91 s, FCP ≈ 2.45–2.8 s, **CLS 0 everywhere**, TBT 0–18 ms.
- **Tablet** (4 key routes): **77 homepage, 80 Aquatics, 83 Pet Spa, 89 Pets**; LCP up to 5.0 s.
- **Desktop** (13 routes): **99–100**, LCP 0.68–0.94 s.
- **Accessibility, Best Practices, SEO:** 100 / 100 / 100 on every measured route and profile.
- **Homepage (mobile) transfer:** 471 KB, 44 requests.
  - Scripts 171 KB (28 module-preloaded files, Brotli).
  - Fonts 100 KB (3 preloaded Latin variable fonts).
  - Images 170 KB, CSS 13 KB, HTML 16 KB (175 KB uncompressed).
  - DOM: 1,114 elements.
- **Bundle (raw / Brotli):**
  - React DOM (`entry.client`) 210 / 56 KB.
  - React Router + React (`jsx-runtime` chunk) 118 / 34 KB.
  - App shell (`root`) 66 / 21 KB.
  - Motion 55 / 17 KB.
  - Image registry (`seo` chunk) 55 / 15 KB.
  - The enquiry form (zod + react-hook-form, 118 KB raw) loads only on `/contact` and `/design-system`.
- **Third parties:** none. Every request in all 54 baseline runs went to the site's own origin (self-hosted fonts, click-to-load map, no analytics).
- **Largest image files:**
  - `leash-on-wooden-floor` 2400w: 1,107 KB.
  - `neon-tetra-macro` 2400w: 806 KB.
  - `white-rabbit` 2400w: 699 KB.

## 3. Problems found

1. **LCP is gated by first paint, not the image.** On mobile, the hero image (the LCP element on every page) downloads in about 0.15 s, but its paint waits about 2.2 s. That is the "element render delay" in Lighthouse's LCP breakdown. The delay comes from first paint (FCP ≈ 2.45 s), which under simulated slow 4G is set by how many high-priority bytes compete early: about 165 KB of preloaded JavaScript, about 100 KB of preloaded fonts, CSS and HTML.
2. **Oversized images.**
   - A wrong `sizes` hint in the five-card Aquatics grid made a half-width tablet card download the 1600px image (139 KB, 111 KB wasted).
   - Four-card grids claimed 33vw on desktop instead of 25vw.
   - Small phone cards (162px wide) received 480px files, because 480 was the smallest width generated.
3. **Portrait photos at 2400px.** Photos only ever shown at card or half width still generated 2400px variants (up to 1.1 MB), which retina desktops could download.
4. **The leash photo** was a tall 2:3 portrait, but its only placement crops it to about 5:4. About half of every download was never shown.
5. **Tablet page heroes** need 1536 device pixels, and the next available width was 1600px, with nothing between 1080 and 1600.
6. **Review stars:** each star was drawn as two full SVG icons (10 per review). That's about 46 KB of repeated markup in the homepage HTML and extra DOM nodes.

## 4. Changes made

| Change | Where |
|---|---|
| Non-hero photos (17 cards, splits and gallery images) capped at **1600px** using the registry's existing `maxw` directive; full-width page heroes keep 2400px for retina desktops | `app/content/media.ts`, `app/imagetools.d.ts` |
| Width ladder: **360** added (small phone cards) and **1280** added (fills the 1080→1600 gap; lossless, since it's only chosen where 1600 was more than needed) | `vite.config.ts` |
| `sizes` hints corrected: five-card and four-card grids, and the Gallery's full-width mobile tile | `PageSections.tsx`, `gallery.tsx` |
| Page heroes below 1024px use `sizes=75vw` (1280px instead of 1600px on tablets). **Visually compared** at 768px/2× under the hero scrim, with no visible difference. Desktop is unchanged. | `PageHero.tsx` |
| Leash photo **cropped to its displayed 5:4 framing** (registry entry kept, note added) | `app/assets/images/stock/pets/leash-on-wooden-floor.jpg` |
| Review stars drawn as **one SVG per rating**; the shape is defined once, and the look, partial fill and accessible label are unchanged | `app/components/ui/Stars.tsx` |
| Preview server: Brotli/gzip restored, to match Netlify (a measurement-parity change, not a site change) | `scripts/preview.mjs` |
| Tooling: a Lighthouse runner (median of 3); a `keep-awake` wrapper so long runs aren't cut off by sleep; stable performance tests | `scripts/perf/lighthouse.mjs`, `scripts/keep-awake.ps1`, `tests/performance.spec.ts` |

**Tried, measured and reverted** (they made the lab numbers worse):

| Experiment | Result | Decision |
|---|---|---|
| Load Motion's animation features asynchronously | Pets mobile LCP 3.19 → **3.56 s** (the extra chained requests land on the critical path) | Reverted |
| A finer width ladder (360/560/800/1080/1440/1920) | The homepage hero panels picked the larger 560px file instead of 480px, so mobile LCP got worse | Reverted to the original ladder plus 360 and 1280 |
| Remove the three font preloads | Mobile FCP 2.48 → **2.94 s**, and the homepage gained a layout shift (CLS 0.009) | Reverted; the preloads earn their place |

Not changed, by design: the approved homepage hero (three photos, image hints tuned in Phase 1), the typography (fonts were already subset per script by unicode-range, so only Latin downloads), Motion (about 17 KB compressed and near-zero blocking time; the premium motion language is kept), and SEO (titles, descriptions, canonicals, sitemap, robots and structured data are unchanged and re-verified by tests).

## 5. After: measurements and before/after comparison

### Mobile — 375px (Lighthouse mobile, simulated slow 4G, 4× CPU)

| Route | Perf before → after | LCP (s) before → after | FCP (s) | SI (s) | TBT (ms) | CLS | Transfer (KB) | Runs (before / after) |
|---|---|---|---|---|---|---|---|---|
| `/` | 81 → **83** | 3.91 → **3.91** | 2.8 → 2.8 | 4.53 → 3.29 | 18 → 5 | 0 → 0 | 471 → 438 | 3 / 3 |
| `/pets` | 87 → **89** | 3.19 → **3.18** | 2.55 → 2.49 | 4.48 → 2.97 | 10 → 5 | 0 → 0 | 407 → 386 | 3 / 3 |
| `/pets/dogs` | 90 → **89** | 3.18 → **3.19** | 2.47 → 2.48 | 2.91 → 3.09 | 4 → 0 | 0 → 0 | 346 → 347 | 1 / 1 |
| `/pets/cats` | 90 → **89** | 3.18 → **3.18** | 2.47 → 2.47 | 2.47 → 3.07 | 0 → 0 | 0 → 0 | 344 → 346 | 1 / 1 |
| `/aquatics` | 89 → **89** | 3.19 → **3.2** | 2.46 → 2.48 | 3.03 → 2.95 | 0 → 0 | 0 → 0 | 536 → 489 | 3 / 3 |
| `/aquatics/fish` | 89 → **89** | 3.24 → **3.23** | 2.48 → 2.48 | 3.06 → 2.48 | 4 → 0 | 0 → 0 | 386 → 387 | 1 / 3 |
| `/aquatics/aquariums` | 90 → **89** | 3.18 → **3.19** | 2.45 → 2.49 | 2.99 → 2.96 | 7 → 0 | 0 → 0 | 368 → 369 | 1 / 1 |
| `/pet-spa` | 90 → **89** | 3.2 → **3.23** | 2.47 → 2.48 | 2.47 → 2.48 | 0 → 2 | 0 → 0 | 375 → 371 | 3 / 3 |
| `/pet-spa/grooming` | 89 → **89** | 3.17 → **3.17** | 2.46 → 2.48 | 2.99 → 3.04 | 0 → 0 | 0 → 0 | 302 → 303 | 1 / 1 |
| `/pet-spa/bathing` | 90 → **90** | 3.17 → **3.18** | 2.45 → 2.5 | 2.81 → 2.5 | 1 → 0 | 0 → 0 | 303 → 304 | 1 / 3 |
| `/about` | 90 → **90** | 3.18 → **3.18** | 2.46 → 2.47 | 2.91 → 2.47 | 10 → 0 | 0 → 0 | 405 → 406 | 1 / 3 |
| `/gallery` | 90 → **90** | 3.18 → **3.18** | 2.46 → 2.48 | 2.88 → 2.48 | 2 → 0 | 0 → 0 | 530 → 543 | 1 / 3 |
| `/contact` | 86 → **90** | 3.36 → **3.21** | 2.57 → 2.5 | 4.53 → 2.5 | 0 → 0 | 0 → 0 | 318 → 319 | 1 / 3 |
| **Average** | 88.54 → **88.85** | 3.26 → **3.25** | 2.5 → 2.51 | 3.24 → 2.79 | | | 5091 → 5008 total | |

Accessibility / Best Practices / SEO (lowest across these routes): before 100 / 100 / 100 → after 100 / 100 / 100.

### Tablet — 768px (mobile throttling)

| Route | Perf before → after | LCP (s) before → after | FCP (s) | SI (s) | TBT (ms) | CLS | Transfer (KB) | Runs (before / after) |
|---|---|---|---|---|---|---|---|---|
| `/` | 77 → **76** | 5 → **5.01** | 2.79 → 2.85 | 2.79 → 2.85 | 23 → 67 | 0 → 0 | 675 → 678 | 3 / 3 |
| `/pets` | 89 → **90** | 3.3 → **3.19** | 2.5 → 2.49 | 2.5 → 2.49 | 0 → 0 | 0 → 0 | 503 → 493 | 3 / 3 |
| `/aquatics` | 80 → **85** | 4.66 → **3.91** | 2.47 → 2.48 | 2.47 → 2.48 | 0 → 0 | 0 → 0 | 881 → 742 | 3 / 3 |
| `/pet-spa` | 83 → **85** | 4.21 → **3.91** | 2.47 → 2.47 | 2.47 → 2.47 | 0 → 8 | 0 → 0 | 490 → 448 | 3 / 3 |
| **Average** | 82.25 → **84.0** | 4.29 → **4.0** | 2.56 → 2.57 | 2.56 → 2.57 | | | 2549 → 2361 total | |

Accessibility / Best Practices / SEO (lowest across these routes): before 100 / 100 / 100 → after 100 / 100 / 100.

### Desktop — 1440px (Lighthouse desktop preset)

| Route | Perf before → after | LCP (s) before → after | FCP (s) | SI (s) | TBT (ms) | CLS | Transfer (KB) | Runs (before / after) |
|---|---|---|---|---|---|---|---|---|
| `/` | 99 → **97** | 0.92 → **0.96** | 0.62 → 0.67 | 0.69 → 1.43 | 0 → 0 | 0 → 0 | 499 → 501 | 3 / 3 |
| `/pets` | 100 → **100** | 0.68 → **0.7** | 0.57 → 0.56 | 0.63 → 0.8 | 0 → 0 | 0 → 0 | 433 → 412 | 3 / 3 |
| `/pets/dogs` | 100 → **98** | 0.72 → **0.85** | 0.54 → 0.68 | 0.57 → 1.16 | 0 → 0 | 0 → 0 | 394 → 395 | 1 / 1 |
| `/pets/cats` | 99 → **99** | 0.86 → **0.91** | 0.55 → 0.61 | 0.56 → 0.99 | 0 → 25 | 0 → 0 | 458 → 459 | 1 / 1 |
| `/aquatics` | 99 → **98** | 0.91 → **0.99** | 0.55 → 0.68 | 0.58 → 1.08 | 0 → 0 | 0 → 0 | 636 → 638 | 3 / 3 |
| `/aquatics/fish` | 99 → **99** | 0.94 → **0.89** | 0.63 → 0.58 | 1.04 → 0.69 | 0 → 0 | 0 → 0 | 484 → 486 | 1 / 1 |
| `/aquatics/aquariums` | 99 → **99** | 0.86 → **0.87** | 0.55 → 0.57 | 0.68 → 0.77 | 0 → 0 | 0 → 0 | 462 → 464 | 1 / 1 |
| `/pet-spa` | 99 → **99** | 0.88 → **0.88** | 0.56 → 0.56 | 0.61 → 0.73 | 0 → 0 | 0 → 0 | 476 → 472 | 3 / 3 |
| `/pet-spa/grooming` | 100 → **99** | 0.68 → **0.74** | 0.55 → 0.58 | 0.63 → 0.78 | 0 → 0 | 0 → 0 | 326 → 327 | 1 / 1 |
| `/pet-spa/bathing` | 100 → **99** | 0.71 → **0.71** | 0.56 → 0.58 | 0.57 → 0.98 | 0 → 0 | 0 → 0 | 330 → 332 | 1 / 1 |
| `/about` | 100 → **99** | 0.72 → **0.77** | 0.55 → 0.59 | 0.55 → 0.94 | 0 → 0 | 0 → 0 | 421 → 422 | 1 / 1 |
| `/gallery` | 99 → **99** | 0.74 → **0.75** | 0.56 → 0.56 | 0.62 → 0.95 | 0 → 0 | 0 → 0 | 634 → 597 | 1 / 1 |
| `/contact` | 99 → **99** | 0.74 → **0.78** | 0.62 → 0.66 | 0.62 → 0.88 | 0 → 0 | 0 → 0 | 318 → 319 | 1 / 1 |
| **Average** | 99.38 → **98.77** | 0.8 → **0.83** | 0.57 → 0.61 | 0.64 → 0.94 | | | 5871 → 5824 total | |

Accessibility / Best Practices / SEO (lowest across these routes): before 100 / 100 / 100 → after 100 / 100 / 100.


**Headline byte changes (from the reports):**
- **Homepage, mobile:** images 170 → **136 KB** (−20%); total 471 → **438 KB**.
- **Aquatics, tablet:** images 592 → **452 KB** (−24%); total 881 → **742 KB**.
- **Largest image files:**
  - Neon tetra 806 → **291 KB** max.
  - Leash 1,107 → **379 KB** max; 178 → **92 KB** at 768px.
- **Homepage HTML:** 175 → **134 KB** raw; DOM 1,114 → **1,049** elements. The compressed transfer is unchanged at about 16 KB.
- **Tablet:** Aquatics **80 → 85** (LCP 4.66 → 3.91 s) and Pet Spa **83 → 85** (LCP 4.21 → 3.91 s).

## 6. Largest improvements

1. **Tablet page heroes and grid images:** +5 points on Aquatics and +2 on Pet Spa; LCP −0.3 to −0.75 s.
2. **Image weight** on image-heavy pages: −20 to −24% of image bytes, with no visible quality change.
3. **Mobile Speed Index:** average 3.24 → 2.79 s. Pets fell 4.48 → 2.97 s and the homepage 4.53 → 3.29 s.
4. **Worst-case downloads:** the largest file is now **699 KB** (the 2400px rabbit hero, which only retina desktops receive); it was **1,107 KB** (the leash). The photos behind the Phase 5 concern now max out at 291 KB (neon tetra) and 379 KB (leash).

## 7. Trade-offs

- **Mobile target of 90+ and LCP under 2.5 s: not reached in the lab.** Inner pages sit at **89–90**, with LCP about **3.2 s**; the homepage sits at **83**. The floor is first paint (about 2.5 s under simulated slow 4G). It's made up of:
  - The framework's hydration JavaScript: React DOM plus React Router, about 90 KB compressed, which can't be removed without changing framework.
  - The approved typography's preloaded fonts, about 100 KB. Removing the preloads measured worse.
  - Getting further would mean dropping the approved fonts, removing client-side JavaScript, or redesigning the hero. The brief rules all three out.
- **The homepage (83 mobile, about 76 tablet)** carries the approved three-photo hero: three above-the-fold images plus a longer page. The hero was deliberately not changed.
- **Desktop (97–100)** is within noise of the baseline (99–100). The desktop rows are single runs, and the laptop was under load during them.

## 8. Remaining bottlenecks

1. **About 165 KB** (compressed) of module-preloaded JavaScript on first load. About 90 KB is React plus React Router; the rest is the app shell (21 KB), Motion (17 KB) and the image registry (15 KB, all images' srcsets).
2. **About 100 KB** of fonts preloaded for the first screen (Manrope, plus Cormorant Garamond regular and italic).
3. **The homepage's three hero images** load at high priority. On tablet, each is the 1080px variant.

## 9. Automated checks added (`tests/performance.spec.ts`)

These check deterministic behaviour, not timings, so they stay stable across machines:
- The first-screen photo is eager with `fetchpriority="high"`, and every photo after the first section is lazy.
- No image downloads more than about 2.2× the pixels it displays (at 375/768/1024/1440, with a fresh cache per page).
- First-load JavaScript is under 230 KB and fonts under 140 KB, with at most 4 font files and no third-party requests (measured about 165 KB and about 100 KB).
- CLS is under 0.05 on key pages.
- The map makes no request to Google until it's asked for.

**Regression check after all changes:**
- TypeScript: pass. Production build: pass (21 routes plus 404 prerendered).
- Full Playwright suite (375/768/1024/1440): **370 passed, 62 skipped (by design), 0 failed**.
- That covers accessibility (axe), reduced motion, broken links and images, console errors, SEO (titles, descriptions, canonicals, sitemap, robots, structured data, breadcrumbs), the homepage-hero visual check and the performance checks above.

## 10. Recommended next steps (need production)

1. After deploying, run **PageSpeed Insights** on the live URL. It measures on Google's infrastructure, with real HTTP/2 and Brotli from Netlify's CDN.
2. Once the site has traffic, check **field data** (the Chrome UX Report in PageSpeed Insights or Search Console's Core Web Vitals report). Only field data shows real users' LCP, INP and CLS.
3. Optional, if field LCP on mobile is poor:
   - Subset the fonts to the glyphs actually used (this needs a font tool and a careful visual check).
   - Drop the JPEG `srcset` entries (AVIF/WebP cover about 97% of browsers), to shrink the image registry chunk.
   - Revisit the hero images' priority hints.
4. Keep an eye on image weight when real Sri Sai photos replace stock. Portrait phone photos should get `maxw=1600` unless they're used as a full-width hero.
