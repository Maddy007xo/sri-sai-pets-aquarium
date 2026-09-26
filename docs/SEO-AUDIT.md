# SEO audit: Phase 6

The audit was run on 26 September 2026 against the production build (`npm run build`). Every value below was read from the **pre-rendered HTML** that crawlers receive. This report makes **no ranking or indexing claims**; nothing has been submitted to Google yet.

## 1. Business identity

This is consistent everywhere and is taken from `app/config/site.ts` (see `docs/SEO-SOURCE-OF-TRUTH.md`).

| | |
|---|---|
| Name | Sri Sai Pets & Aquarium |
| Address | Chettikulam, Annamalai R.F., Tamil Nadu 606601 (locality: Tiruvannamalai) |
| Phone | +91 93603 65551 |
| Hours | Mon–Fri 10:00–21:30 · Sat 10:00–22:00 · Sun 10:00–21:00 |
| Social | Instagram @_sai_pets_ (the stored, verified URL); Google Business Profile |
| Experience | 18 years of experience in the pet and aquarium field |

A test checks the footer of every page for the same name, phone, address, hours and Instagram link.

## 2. Findings before Phase 6

| # | Finding | Severity |
|---|---|---|
| 1 | `site.url` was hardcoded to `https://example.netlify.app`, so every canonical and URL pointed at a placeholder domain | High |
| 2 | There was no sitemap.xml and no robots.txt | High |
| 3 | There were no `og:image`, `twitter:title`, `twitter:description` or `twitter:image` tags | Medium |
| 4 | Titles were generic ("Pets · Sri Sai Pets & Aquarium" pattern) and most descriptions used the same "at Sri Sai Pets & Aquarium, Tiruvannamalai —" template; 3 were over 175 characters | Medium |
| 5 | Inner-page H1s were creative lines only ("Colour, calm and movement."); the page topic sat outside the H1 | Medium |
| 6 | Breadcrumb labels disagreed: `/pet-spa` said "Pet Spa & Care" but its detail pages said "Pet Spa"; the Home breadcrumb URL lacked the trailing slash used by the home canonical | Low |
| 7 | The 404 page was noindex but still had a canonical tag | Low |
| 8 | The JSON-LD had no `@id`, `url`, `image`, `description` or WebSite node, and no Service markup | Low |
| 9 | The enquiry band and footer showed the address without the locality "Tiruvannamalai" | Low |

These were already correct: prerendered HTML (the metadata is not added by JavaScript), unique titles and descriptions, self-referencing canonicals, no rating or review markup, legacy 301 redirects, and noindex on `/design-system`.

## 3. Changes

- **Site URL:** the value is now configurable. It comes from `VITE_SITE_URL`, or on Netlify from its `URL` variable (mapped in `vite.config.ts`). A test build with `URL=https://sri-sai-demo.netlify.app` produced canonicals, JSON-LD `@id`s, the sitemap and robots.txt on that domain. `npm run build:launch` fails while the URL is unset, and the post-build step prints a warning.
- **Titles and descriptions:** all 21 indexable pages were rewritten; the copy is kept in the content layer (`en/seo.ts`, `en/pages.ts`, `en/about.ts`). The full business name "Sri Sai Pets & Aquarium" appears in every title. Tiruvannamalai appears in 11 titles, where it describes the page naturally; the other 10 don't force it.
- **H1s:** each inner page's label now opens its H1, e.g. "Fish: Colour, calm and movement." The visual design is unchanged. Where the creative lines already start with the page name ("Pet grooming.", "Pets & companions."), the label stays outside to avoid repetition. The homepage hero is untouched.
- **Open Graph and Twitter:** `og:image` (with width, height and alt) and `twitter:title`, `twitter:description`, `twitter:image` and `twitter:image:alt` are on every page. The image is each page's own hero photo, or the real store-interior photo for general pages. It uses the existing JPEG variant closest to 1200px wide, so no new assets were needed.
- **Structured data:**
  - A sitewide `@graph` holds **PetStore** (a LocalBusiness subtype: `@id`, name, url, description, telephone, address, geo, hasMap, opening hours, the real store photo as `image`, sameAs to Instagram and Google Maps, and `makesOffer` for the confirmed services) and **WebSite**.
  - **BreadcrumbList** is on every inner page and matches the visible trail.
  - **Service** appears only on `/pet-spa/grooming`, `/pet-spa/bathing` and `/aquatics/setup-maintenance`, for confirmed services only; it has no price, area or duration.
  - There is no `aggregateRating`, no `review`, no `priceRange`, and no `logo` until the real logo is configured.
- **Sitemap and robots:**
  - `scripts/postbuild.mjs` builds `sitemap.xml` from the generated HTML. It lists only pages that are not noindex and whose canonical points to themselves: **21 URLs**, with no 404, no design-system page, no query strings and no redirects.
  - `robots.txt` allows everything and references the sitemap. The build **fails** on malformed JSON-LD, or on an indexable page with a missing or foreign canonical.
- **Noindex pages:** these have no canonical tag.
- **Breadcrumbs:** these use the pillar's own name ("Home → Pet Spa & Care → Pet Grooming").
- **Local context:** the enquiry band on every page reads "Chettikulam, Annamalai R.F., Tiruvannamalai, Tamil Nadu 606601", and the footer address adds "Tiruvannamalai". No new service areas or landmarks were added.

## 4. Indexable routes and metadata (from the built HTML)

| Route | Title | Chars | Description chars | H1 (as read by crawlers) | Robots | JSON-LD |
|---|---|---|---|---|---|---|
| `/` | Sri Sai Pets & Aquarium — Pets, Aquariums & Pet Grooming in Tiruvannamalai | 74 | 168 | Everything for the lives you love. | index | PetStore, WebSite |
| `/pets` | Pet Shop in Tiruvannamalai — Dogs, Cats & Birds \| Sri Sai Pets & Aquarium | 73 | 160 | Pets & companions. | index | BreadcrumbList, PetStore, WebSite |
| `/pets/dogs` | Dogs & Dog Supplies \| Sri Sai Pets & Aquarium | 45 | 148 | Dogs: For the dogs in your life. | index | BreadcrumbList, PetStore, WebSite |
| `/pets/cats` | Cats & Kittens \| Sri Sai Pets & Aquarium | 40 | 140 | Cats: For the cats who run the house. | index | BreadcrumbList, PetStore, WebSite |
| `/pets/birds` | Birds — Parrots, Lovebirds & More \| Sri Sai Pets & Aquarium | 59 | 158 | Birds: Colour, song and company. | index | BreadcrumbList, PetStore, WebSite |
| `/pets/small-pets` | Rabbits & Small Pets \| Sri Sai Pets & Aquarium | 46 | 140 | Small pets, big company. | index | BreadcrumbList, PetStore, WebSite |
| `/pets/accessories` | Pet Food & Accessories in Tiruvannamalai \| Sri Sai Pets & Aquarium | 66 | 163 | Pet care & accessories. | index | BreadcrumbList, PetStore, WebSite |
| `/aquatics` | Aquarium & Fish Shop in Tiruvannamalai \| Sri Sai Pets & Aquarium | 64 | 159 | Aquatics: Aquatic life. | index | BreadcrumbList, PetStore, WebSite |
| `/aquatics/fish` | Aquarium Fish in Tiruvannamalai \| Sri Sai Pets & Aquarium | 57 | 151 | Fish: Colour, calm and movement. | index | BreadcrumbList, PetStore, WebSite |
| `/aquatics/aquariums` | Fish Tanks, Planted Tanks & Terrariums \| Sri Sai Pets & Aquarium | 64 | 156 | Aquariums: A living centrepiece. | index | BreadcrumbList, PetStore, WebSite |
| `/aquatics/aquascaping` | Aquascaping & Planted Aquariums \| Sri Sai Pets & Aquarium | 57 | 151 | Aquascaping: Underwater landscapes. | index | BreadcrumbList, PetStore, WebSite |
| `/aquatics/accessories` | Aquarium Accessories, Plants & Fish Food \| Sri Sai Pets & Aquarium | 66 | 153 | Aquarium Accessories: Everything around the tank. | index | BreadcrumbList, PetStore, WebSite |
| `/aquatics/setup-maintenance` | Aquarium Setup & Maintenance in Tiruvannamalai \| Sri Sai Pets & Aquarium | 72 | 143 | Aquarium Setup & Maintenance: Set up well. Kept well. | index | BreadcrumbList, PetStore, Service, WebSite |
| `/pet-spa` | Pet Spa & Care — Grooming and Bathing \| Sri Sai Pets & Aquarium | 63 | 161 | Pet Spa & Grooming. | index | BreadcrumbList, PetStore, WebSite |
| `/pet-spa/grooming` | Pet Grooming in Tiruvannamalai \| Sri Sai Pets & Aquarium | 56 | 160 | Pet grooming. | index | BreadcrumbList, PetStore, Service, WebSite |
| `/pet-spa/bathing` | Pet Bathing in Tiruvannamalai \| Sri Sai Pets & Aquarium | 55 | 160 | Pet bathing. | index | BreadcrumbList, PetStore, Service, WebSite |
| `/services` | Services — Pets, Aquariums & Pet Care \| Sri Sai Pets & Aquarium | 63 | 165 | Services: Pets, aquatics and care. | index | BreadcrumbList, PetStore, WebSite |
| `/gallery` | Gallery \| Sri Sai Pets & Aquarium, Tiruvannamalai | 49 | 157 | Gallery: Life at Sri Sai. | index | BreadcrumbList, PetStore, WebSite |
| `/reviews` | Customer Reviews \| Sri Sai Pets & Aquarium, Tiruvannamalai | 58 | 140 | Reviews: Customer voices. | index | BreadcrumbList, PetStore, WebSite |
| `/about` | About Sri Sai Pets & Aquarium — 18 years of experience | 54 | 148 | About Sri Sai. | index | BreadcrumbList, PetStore, WebSite |
| `/contact` | Contact & Directions \| Sri Sai Pets & Aquarium, Tiruvannamalai | 62 | 167 | Contact: Visit or get in touch. | index | BreadcrumbList, PetStore, WebSite |
| `/design-system` | Design Foundation \| Sri Sai Pets & Aquarium | 43 | 44 | Living spaces. Living companions. | noindex | PetStore, WebSite |
| `/404` | Page not found \| Sri Sai Pets & Aquarium | 40 | 102 | This space is still empty. | noindex | PetStore, WebSite |

Descriptions on indexable pages are 140–168 characters. `/design-system` and `/404` are `noindex`, have no canonical and are not in the sitemap. Netlify serves `/404.html` with a 404 status for unknown URLs.

## 5. Technical SEO

| Item | Status |
|---|---|
| Canonical | Self-referencing on all 21 indexable pages, over HTTPS, one host, no query strings or hashes, no trailing slash except the homepage (`/`). Checked at build time and in tests. |
| Sitemap | `/sitemap.xml`, 21 URLs, generated at build time. |
| robots.txt | `Allow: /` plus the sitemap line; assets are not blocked. |
| Redirects | `/aquarium` → `/aquatics`, `/aquarium/*` → `/aquatics/:splat`, `/pets/care-accessories` → `/pets/accessories`, all 301 with no chains (tested against `netlify.toml`; they take effect on Netlify, not on the local static server). |
| 404 | Branded page, noindex, no canonical, links home, not in the sitemap. |
| Open Graph / Twitter | Complete on every indexable page. |
| Rendering | Title, description, canonical, OG, JSON-LD, H1, navigation, internal links and business details are all in the initial HTML (the site is prerendered). |

## 6. Internal linking

- **Pillars → detail pages:** Pets links to its 4 categories plus Pet Care & Accessories; Aquatics links to all 5; Pet Spa links to Grooming and Bathing. Every pillar ends with an enquiry link.
- **Detail pages:** each has 2–3 "Related" links that cross pillars where it helps, e.g. Dogs → Grooming, Aquariums → Aquascaping and Setup & Maintenance, Aquascaping → Setup & Maintenance, Grooming ↔ Bathing.
- **Navigation:** dropdowns, the footer site map and breadcrumbs link every page. A test confirms there are no broken internal links.

## 7. Local SEO

- **How Tiruvannamalai appears:** it's represented honestly through the verified address and locality (visible, and in the PetStore schema), the geo coordinates and Google Maps link, the hours, local titles and descriptions where natural, and the address line in each page's enquiry band.
- **What's absent:** there are no doorway or location pages, no invented service areas and no nearby-city claims.
- **FAQ content** was reviewed and deliberately **not added**. Useful questions would need answers beyond the verified facts (stock, animal types for the spa, delivery area), and Google no longer shows FAQ rich results for business sites.

## 8. Google Business Profile alignment

The website matches the stored GBP data for name, phone, address, hours and Instagram. The GBP "website" field should point to the final domain once it's live. **No changes were made to the Google Business Profile itself.**

## 9. Validation (actually run)

- **Schema.org Markup Validator** (validator.schema.org, run by Google): the home, grooming and setup-maintenance JSON-LD, pasted as code, returned **0 errors and 0 warnings** for PetStore, WebSite, BreadcrumbList and Service. Google's Rich Results Test was not run: it needs the site on a public URL.
- **Build-time checks** (`scripts/postbuild.mjs`): all JSON-LD parses, and canonicals are correct on every prerendered page.
- **Playwright (full suite, 4 widths: 375, 768, 1024, 1440):** **353 passed, 59 skipped (by design; the HTML-level SEO checks run once, at 1440), 0 failed.** This includes `tests/seo.spec.ts` (metadata in the raw HTML, noindex pages, H1s, structured data, breadcrumbs, Service scope, sitemap, robots, redirects and business consistency), accessibility (axe), reduced motion, broken links and images, console errors, and the homepage-hero visual check.
- **Test environment fix:** the previous local preview server (`serve`) crashed under the image-heavy test load with Windows `EMFILE: too many open files`. That caused the earlier "connection refused" failures. `npm run preview` now uses `scripts/preview.mjs`, a small static server that serves clean URLs, returns 404 status for unknown paths and reads each file without keeping handles open.

## 10. Still to do (outside this phase)

- Set the real domain (`VITE_SITE_URL`, or the Netlify primary domain).
- Verify the site in Google Search Console, submit `sitemap.xml` and inspect key URLs.
- Run the Rich Results Test on the live URL.
- Update the GBP website field to the live domain.
- Add the real logo (`site.logo.src`); it then appears in the structured data automatically.
- Phase 7: performance.
