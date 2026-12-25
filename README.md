# Sri Sai Pets & Aquarium — website

_Everything for Your Beloved Companions._ One premium brand, three connected pillars: Pets + Aquatics + Pet Care (spa: grooming & bathing).

A static brand and lead-generation site with one serverless function (Noah, the AI chat): React 19 + TypeScript + React Router 8 (pre-rendered) + Vite 8 + Tailwind CSS 4 + Motion. It deploys to Netlify.

**Status: Phase 2 complete (site shell).** All 20 pages exist: Home; Pets (Dogs, Cats, Birds, Small Pets, Pet Care & Accessories); Aquatics (Fish, Aquariums, Aquascaping, Accessories, Setup & Maintenance); Pet Spa (Grooming, Bathing); Gallery, Reviews, About, Contact. The style tile is at `/design-system` (not indexed).

**Verified business data** (name, address, phone, hours, Google rating, reviews, Instagram) was taken from the business’s own Google Business Profile and Instagram on 25 Sep 2026 — see `app/config/site.ts` and `app/content/en/reviews.ts`. Pet grooming and bathing were confirmed by the owner (25 Sep 2026); add other spa services to `app/content/en/spa.ts` only once confirmed. The WhatsApp number was confirmed by the owner (25 Dec 2026). Still unconfirmed: email, logo file.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm install` |
| Develop (http://localhost:5173) | `npm run dev` |
| Type-check | `npm run typecheck` |
| Production build → `build/client` | `npm run build` |
| Preview the build (http://localhost:4173, Netlify-like routing) | `npm run preview` (stop it before rebuilding) |
| Tests (Playwright, 4 viewports) | `npm run build && npm test` |
| Update visual baselines after an approved design change | `npm run test:update` |
| Launch build: fails if any placeholder or stock image remains | `npm run build:launch` |

The first test run needs `npx playwright install chromium`.

## Where things live

```
app/config/site.ts        Company details — phone, WhatsApp, email, address, hours, social, stats, logo
app/config/whatsapp.ts    Every pre-filled WhatsApp message
app/config/navigation.ts  Menu items, routes and pre-rendered paths (single source)
app/content/en/pages.ts   Copy for every pillar and detail page (verified claims only)
app/content/en/about.ts   About page — [OUR STORY] placeholder until supplied
app/content/media.ts      Image registry (every photo on the site)
app/content/en/*.ts       All copy (English). Add app/content/ta/ later for Tamil.
app/app.css               Design tokens (colours, type scale, spacing, motion)
app/components/           ui/ · layout/ · cards/ · sections/ · feature/
app/motion/               Motion tokens and reveal primitives
```

## Replacing placeholders

- **Business details:** edit `app/config/site.ts`. Any `[BRACKETED]` value shows on the site as a dashed "to be supplied" tag.
- **Reviews:** copy new ones verbatim from Google into `app/content/en/reviews.ts` (name and star rating exactly as shown). Update the overall rating/count in `site.ts → google`.
- **Photos:** everything is in one registry, `app/content/media.ts`. To swap in a real Sri Sai photo:
  1. Add the file to `app/assets/images/sri-sai/` (JPG, ideally 2400px wide or more).
  2. Point that entry's import at the new file (keep the `?responsive` suffix).
  3. On the same entry, set `status: "real"`, update `alt` and set `source`. For Pet Spa photos, the `alt` must not name an animal type.
  4. Optionally add a `label` (and a `href`, if the photo is also online) so it is featured in "From our store" on the homepage and Gallery.
  - The AVIF, WebP and JPEG sizes are generated automatically.
  - The "Illustrative image" label disappears by itself, and the photo moves out of the Gallery's illustrative section.
  - No component needs editing.
- **Storefront photo:** the `storeFront` entry currently shows a "coming soon" frame at the photo's final size. Add `picture` and set `status: "real"`; the layout does not change.
- **Pet Spa photos:** replace the `grooming`, `bathing`, `spaFeature` and `heroCare` entries as above. They are used on the homepage, the Pet Spa pages and the Gallery.
- **Logo:** put the file (SVG or transparent PNG, 512px or larger) in `public/brand/` and set `logo.src` in `site.ts`.
  - Add `logo.srcOnDark` if a version for dark backgrounds is needed.
  - `site.ts` is the only place the logo path is set. The navbar, mobile menu, footer and search-engine data all read it from there.
- **Email:** the business has no email, so none is shown. If one is created, set `contact.email` in `site.ts`.
- **Experience:** `site.ts → experience` holds the one confirmed figure: 18 years of experience in the pet and aquarium field. Don't reword it as years in business or a founding year.
- **Hero video (optional):** either panel can take footage, e.g. `<Hero pets={{ kind: "video", src: "/media/pets.mp4", poster: "heroPets" }} />`. Mobile and reduced-motion users still see the still image.

Before going live, `npm run build:launch` must pass.

## Real, stock and placeholder images

Every photo is registered in `app/content/media.ts` with one of three statuses:

- **real:** genuine Sri Sai content in `app/assets/images/sri-sai/` (Instagram frames and an owner video frame from Google). It's shown plainly and featured in "From our store" on the homepage and Gallery.
- **stock:** licensed photography from Unsplash (free commercial use), stored locally in `app/assets/images/stock/` under `pets/`, `aquatics/`, `spa/` and `editorial/`.
  - Stock is never presented as Sri Sai's store, pets, customers, staff or work.
  - Where a page could be misread, it carries an "Illustrative image" label, and in the Gallery it sits under "Illustrative imagery".
- **placeholder:** no photo yet (the storefront). A designed "coming soon" frame is shown at the photo's final size.

`docs/IMAGE-SOURCES.md` lists the source page, photographer, licence, alt text and usage of every image. It is generated from the registry with `npm run docs:images`, and a test fails if it goes out of date or if any stock image is missing its source details.

To see a "Stock image" badge on every stock photo while reviewing, run:

```
VITE_SHOW_ASSET_FLAGS=true npm run dev
```

## SEO

- **Domain:** set `VITE_SITE_URL=https://your-domain` for the build. On Netlify the site's primary URL is used automatically. Canonical URLs, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt` all follow it, and `npm run build:launch` fails until it's set.
- **Generated at build time** by `scripts/postbuild.mjs`: `sitemap.xml` (indexable, self-canonical pages only) and `robots.txt`. The build fails on malformed JSON-LD or a wrong canonical.
- **Where the SEO copy lives:** titles and descriptions are in `app/content/en/seo.ts`, `en/pages.ts` and `en/about.ts`; structured data is in `app/lib/seo.ts`.
- **Rules and audit:** see `docs/SEO-SOURCE-OF-TRUTH.md` for the rules and `docs/SEO-AUDIT.md` for the audit.

## Performance

- **Lab measurements:** `node scripts/perf/lighthouse.mjs <label>` runs Lighthouse against the production build and writes reports to `.perf/<label>/`. Add `--quick`, `--mobile` or `--runs=3` to narrow or repeat runs.
- **Results:** see `docs/PERFORMANCE-AUDIT.md`. These are lab numbers, not real-user data.
- **Long runs on Windows:** wrap them as `powershell -ExecutionPolicy Bypass -File scripts/keep-awake.ps1 <command>` so the laptop doesn't sleep mid-run.
- **Images:** a photo that is never shown full-width should get `&maxw=1600` in `app/content/media.ts`.

## Enquiries

The form builds a pre-filled WhatsApp message and opens WhatsApp. There is no backend in V1. To add an email or form service later, extend `submitEnquiry()` in `app/lib/enquiry.ts`; the form component does not change.

## Noah, the AI chat

- **What visitors see:** `app/components/chat/` (mascot, window, callback form). All fixed wording is in `app/content/en/chat.ts`.
- **What Noah knows:** `scripts/build-knowledge.mjs` builds it from `app/config/site.ts` and `app/content/en/` on every `dev` and `build`. Edit the website content, never the generated file.
- **The rules:** `server/chat/prompt.ts` (instructions), `server/chat/guard.ts` (price and stock questions never reach the AI, and replies are checked), `server/chat/handler.ts` (limits).
- **The AI service:** Google Gemini by default (`gemini-3.5-flash-lite`). `AI_PROVIDER`, `AI_MODEL` and friends switch it; see `.env.example`. A new provider is one file in `server/chat/providers/`.
- **Try it locally:** copy `.env.example` to `.env`, add the key, run `npm run dev`. Local callback requests are saved in `.enquiries.local.jsonl` instead of being sent.

### Going live

1. Create a free key at https://aistudio.google.com/apikey.
2. Netlify: **Project configuration > Environment variables**, add `GEMINI_API_KEY`, tick "Contains secret values". Never put the key in the code.
3. Netlify: **Forms > Enable form detection**.
4. Push to GitHub; Netlify builds and deploys.
5. Netlify: **Forms > Submission notifications**, add an email notification for the form `noah-callback`. Send yourself a test request, and look in **Spam submissions** too if one seems missing.

## Deploy (Netlify)

`netlify.toml` is already set up: the build command is `npm run build` and the publish directory is `build/client`. Every page is pre-rendered, and unknown URLs are served the branded `404.html`.
