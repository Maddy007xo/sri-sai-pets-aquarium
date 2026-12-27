/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  COMPANY INFORMATION — the single place to update business details.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  VERIFIED values below were taken on 25 Sep 2026 from the business's own
 *  Google Business Profile (share.google/dRrzJNvOl8iKyWDAn) and Instagram
 *  (@_sai_pets_). Re-check them whenever the profile changes.
 *
 *  Any value written as a [BRACKETED TOKEN] is still unknown. It is shown on
 *  the site as a "to be supplied" tag, and `npm run build:launch` refuses to
 *  build while any placeholder remains. Never guess a value.
 *
 *  Phone / WhatsApp numbers: international format, digits only, e.g. "919360365551".
 */

/** Used only until the real domain is configured (see `url` below). */
export const SITE_URL_PLACEHOLDER = "https://example.netlify.app";

/**
 * The build-time site URL. Written as the literal `import.meta.env.VITE_SITE_URL`
 * so Vite can substitute it; outside Vite (Node test runner) it is undefined.
 */
function configuredSiteUrl(): string | undefined {
  try {
    return import.meta.env.VITE_SITE_URL || undefined;
  } catch {
    return undefined;
  }
}

export const site = {
  // Google lists "Sri Sai Pets And Aquarium"; the logo reads "SRI SAI PETS & AQUARIUM".
  name: "Sri Sai Pets & Aquarium",
  shortName: "Sri Sai",
  /** Brand line from the business's own logo badge (Instagram profile). */
  tagline: "Everything for Your Beloved Companions",
  /** Google Business category. */
  descriptor: "Pet store in Tiruvannamalai",

  /**
   * Confirmed by the business (Phase 4 brief, 25 Sep 2026): the owner has 18
   * years of experience in the pet and aquarium field. Use it exactly as that —
   * NOT "18 years in business", a founding year, or grooming/veterinary experience.
   */
  experience: {
    years: 18,
    field: "pet and aquarium field",
  },

  /**
   * Logo. The business uses a circular "SRI SAI · PETS & AQUARIUM" badge, but
   * only a 150px copy is available (Instagram avatar) — too small to use.
   * While `src` is null a typographic PLACEHOLDER wordmark is shown.
   * To use the real logo: put the original file in /public/brand/ and set, e.g.
   *   src: "/brand/logo.png", srcOnDark: "/brand/logo.png", width: 512, height: 512, shape: "round"
   * This is the ONLY place the logo path is set — navbar, mobile menu, footer and
   * the search-engine data (JSON-LD `logo`) all read it from here.
   * `shape` picks the display size: "round" for the circular badge (shown larger so
   * its detail stays legible), "wide" for a horizontal wordmark. The navbar,
   * mobile menu and footer keep their layout either way.
   */
  logo: {
    /** Path under /public, e.g. "/brand/sri-sai-logo.svg" or ".png" (transparent, ≥ 512px). */
    src: null as string | null,
    /** Optional version for dark backgrounds (footer, overlay navbar). Falls back to `src`. */
    srcOnDark: null as string | null,
    width: 512,
    height: 512,
    shape: "round" as "round" | "wide",
  },

  contact: {
    /** Verified — Google Business Profile, Instagram posters, and confirmed by the owner. */
    phone: "919360365551",
    phoneDisplay: "+91 93603 65551",
    /** Unconfirmed: the owner will confirm whether +91 93603 65551 is on WhatsApp. Until then keep the placeholder. */
    whatsapp: "919360365551",
    /**
     * The business has no email address (owner, 25 Sep 2026), so no email is
     * shown anywhere. Set a real address here if one is created later.
     */
    email: null as string | null,
  },

  /** As painted on the shop's name board; confirmed by the owner on 27 Dec 2026. `geo` is Google's pin. */
  address: {
    lines: ["No. 22-G-/62, Polur Road", "Opp. Tamilnadu Hotel", "Tiruvannamalai 606601"],
    street: "No. 22-G-/62, Polur Road, Opp. Tamilnadu Hotel",
    city: "Tiruvannamalai",
    region: "Tamil Nadu",
    postalCode: "606601",
    country: "IN",
    geo: { lat: 12.2465141, lng: 79.0721176 },
  },

  google: {
    /** The owner-supplied Google Business Profile link. */
    profile: "https://share.google/dRrzJNvOl8iKyWDAn",
    /** Stable Google Maps place link (from the profile's place id). */
    maps: "https://www.google.com/maps?cid=13194744266865118059",
    directions: "https://www.google.com/maps/dir/?api=1&destination=12.2465141%2C79.0721176",
    writeReview: "https://www.google.com/maps?cid=13194744266865118059",
    /** Shown on Google on 25 Sep 2026. Update when it changes. */
    rating: 4.3,
    reviewCount: 38,
    asOf: "2026-09-25",
  },

  /** Verified — Google Business Profile, 25 Sep 2026. */
  hours: [
    { days: "Monday – Friday", hours: "10:00 am – 9:30 pm", schema: ["Mo", "Tu", "We", "Th", "Fr"], opens: "10:00", closes: "21:30" },
    { days: "Saturday", hours: "10:00 am – 10:00 pm", schema: ["Sa"], opens: "10:00", closes: "22:00" },
    { days: "Sunday", hours: "10:00 am – 9:00 pm", schema: ["Su"], opens: "10:00", closes: "21:00" },
  ],

  social: {
    instagram: { handle: "@_sai_pets_", url: "https://www.instagram.com/_sai_pets_/" },
  },

  /**
   * Canonical production URL (canonical tags, Open Graph, JSON-LD, sitemap,
   * robots.txt). No trailing slash. Set at build time — never hardcode a guess:
   *   • VITE_SITE_URL=https://www.example.in   (custom domain), or
   *   • on Netlify, the site's primary URL is picked up automatically
   *     (vite.config.ts maps Netlify's `URL` variable onto VITE_SITE_URL).
   * The fallback below is a PLACEHOLDER; `npm run build:launch` fails while it is used.
   */
  url: (configuredSiteUrl() || SITE_URL_PLACEHOLDER).replace(/\/+$/, ""),
  locale: "en-IN",
} as const;

export type Site = typeof site;
