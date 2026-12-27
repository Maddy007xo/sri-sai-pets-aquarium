# SEO source of truth: Sri Sai Pets & Aquarium

This is an internal reference; it is not published on the site. The **values themselves live in code**, and this document explains where they live and the rules for using them. There is no second configuration system.

| What | Where it lives |
|---|---|
| Business name, phone, address, hours, Google profile, Instagram, experience, logo, site URL | `app/config/site.ts` |
| Titles and descriptions: general pages | `app/content/en/seo.ts` |
| Titles and descriptions: pillar and detail pages | `app/content/en/pages.ts` (`meta`) |
| Title and description: About | `app/content/en/about.ts` (`meta`) |
| Meta tags, JSON-LD (PetStore, WebSite, Service) | `app/lib/seo.ts` |
| BreadcrumbList | `app/components/layout/Breadcrumbs.tsx` |
| sitemap.xml, robots.txt, pre-render SEO checks | `scripts/postbuild.mjs` (generated from the built HTML) |
| Legacy redirects | `netlify.toml` |
| Images, alt text, real/stock status | `app/content/media.ts` → `docs/IMAGE-SOURCES.md` |

## Business identity (verified)

| Field | Value | Source |
|---|---|---|
| Business name | **Sri Sai Pets & Aquarium** (Google lists "Sri Sai Pets And Aquarium"; the logo reads "SRI SAI PETS & AQUARIUM") | Google Business Profile, Instagram |
| Location | No. 22-G-/62, Polur Road, Opp. Tamilnadu Hotel, Tiruvannamalai 606601 | Shop name board, confirmed by the owner (27 Dec 2026). Google still lists Chettikulam, Annamalai R.F. |
| Primary location (locality) | Tiruvannamalai | Google Business Profile category "Pet store in Tiruvannamalai" |
| Phone | +91 93603 65551 | Owner, Google, Instagram |
| Hours | Mon–Fri 10:00 am – 9:30 pm · Sat 10:00 am – 10:00 pm · Sun 10:00 am – 9:00 pm | Google Business Profile |
| Instagram | **@_sai_pets_**: https://www.instagram.com/_sai_pets_/ | Instagram profile (verified in Phase 1) |
| Google Business Profile | https://share.google/dRrzJNvOl8iKyWDAn (Maps cid 13194744266865118059) | — |
| Experience | "18 years of experience in the pet and aquarium field" (exact wording) | Owner (Phase 4) |
| Email | None; the business has no email | Owner |
| WhatsApp | Not confirmed; stays `[WHATSAPP]` | — |
| Website URL | **Not yet decided.** Set `VITE_SITE_URL`, or build on Netlify to use its primary URL | — |

> Note: the Phase 6 brief wrote the Instagram handle as "@sai_pets". The verified profile stored in the project is **@_sai_pets_** (with underscores). The site uses the stored, verified URL. Please confirm if the handle has changed.

## Primary themes

**Pets · Aquatics · Pet Spa & Care** are three equal pillars.

- **Pets:** dogs, cats, birds, small pets, pet food, accessories and care products.
- **Aquatics:** aquarium fish, aquariums and fish tanks, planted tanks and aquascaping, terrariums, aquarium accessories, aquarium setup and fish tank maintenance.
- **Pet Spa & Care:** **Pet Grooming** and **Pet Bathing** only.

## Local search themes (targets, not claims)

The site aims to be relevant for searches such as "pet shop in Tiruvannamalai", "aquarium shop Tiruvannamalai", "aquarium fish Tiruvannamalai", "pet grooming Tiruvannamalai", "pet bathing Tiruvannamalai", "aquarium setup / maintenance Tiruvannamalai" and "Sri Sai Pets". These are **themes**, and the site does not claim to rank for them.

## Rules

1. Describe the actual page. Mention Tiruvannamalai or Polur Road only where it reads naturally, and never stuff keywords.
2. Always use the full business name **Sri Sai Pets & Aquarium**. Never "Sri Sai Pet Shop", "Sri Sai Aquarium Store" and similar variants.
3. Make no claims such as best, #1, top, leading, most trusted or highest-rated. Don't invent service areas, landmarks, branches, prices, FAQs or reviews.
4. Put no rating or review markup in structured data. Reviews are shown as genuine, verbatim content only.
5. `logo` goes in structured data only once the real logo file is configured. Never use a stock image as a logo or as a picture of the store.
6. Don't create doorway or location pages (e.g. `/pet-shop-chennai`). The 21 primary pages are the whole site.
7. Keep internal pages (`/design-system`, `/404`) `noindex` and out of the sitemap. Never block them in robots.txt, or crawlers can't see the `noindex`.
