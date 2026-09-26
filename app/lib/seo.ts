import { site } from "~/config/site";
import { getMedia, type MediaId } from "~/content/media";
import { pageSeo } from "~/content/en/seo";

interface SeoInput {
  /** Search title. The business name is appended only if it is missing. */
  title?: string;
  description?: string;
  path?: string;
  /** Social preview image (Open Graph / Twitter). Defaults to the real store photo. */
  image?: MediaId;
  noindex?: boolean;
}

/** The real Sri Sai store interior — the default social preview. */
const DEFAULT_IMAGE: MediaId = "storeAisle";

const BUSINESS_ID = `${site.url}/#business`;
const WEBSITE_ID = `${site.url}/#website`;

/**
 * An absolute URL for a registry image, sized for social previews: the JPEG
 * variant closest to 1200px wide from the image's existing srcset (no extra
 * assets are generated). Placeholders have no image.
 */
export function socialImage(id: MediaId) {
  const asset = getMedia(id);
  if (!asset.picture) return undefined;
  const { img, sources } = asset.picture;
  const candidates = (sources.jpeg ?? sources.jpg ?? `${img.src} ${img.w}w`)
    .split(",")
    .map((s) => s.trim().split(/\s+/))
    .map(([src, w]) => ({ src, w: Number.parseInt(w, 10) || img.w }));
  const pick = candidates.filter((c) => c.w >= 1080).sort((a, b) => a.w - b.w)[0] ?? candidates.sort((a, b) => b.w - a.w)[0];
  return {
    url: `${site.url}${pick.src}`,
    width: pick.w,
    height: Math.round((pick.w * img.h) / img.w),
    alt: asset.alt,
  };
}

/** Builds the <meta> list for a route: title, description, canonical, Open Graph, Twitter, robots. */
export function seo({ title = pageSeo.home.title, description = pageSeo.home.description, path = "/", image = DEFAULT_IMAGE, noindex }: SeoInput = {}) {
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const url = `${site.url}${path === "/" ? "/" : path}`;
  const img = socialImage(image) ?? socialImage(DEFAULT_IMAGE);
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:locale", content: site.locale.replace("-", "_") },
    ...(img
      ? [
          { property: "og:image", content: img.url },
          { property: "og:image:width", content: String(img.width) },
          { property: "og:image:height", content: String(img.height) },
          { property: "og:image:alt", content: img.alt },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    ...(img ? [{ name: "twitter:image", content: img.url }, { name: "twitter:image:alt", content: img.alt }] : []),
    // A noindex page gets no canonical (it should not point search engines anywhere).
    ...(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : [{ tagName: "link", rel: "canonical", href: url }]),
  ];
}

/**
 * Sitewide structured data: the business (PetStore — a LocalBusiness subtype)
 * and the website. Verified facts only (config/site.ts).
 *  • No aggregateRating / review markup: Google does not allow a business to
 *    mark up reviews of itself on its own site, and none are self-served here.
 *  • No priceRange, areaServed or founding date — none are verified.
 *  • `logo` appears only once the official logo file is configured.
 */
export function siteJsonLd() {
  const storePhoto = socialImage(DEFAULT_IMAGE);
  const business = {
    "@type": "PetStore",
    "@id": BUSINESS_ID,
    name: site.name,
    url: `${site.url}/`,
    description: pageSeo.home.description,
    slogan: site.tagline,
    telephone: `+${site.contact.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.lines[0],
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    hasMap: site.google.maps,
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schema.map((d) => `https://schema.org/${{ Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" }[d]}`),
      opens: h.opens,
      closes: h.closes,
    })),
    // A real photo of the store interior (never stock).
    ...(storePhoto ? { image: storePhoto.url } : {}),
    ...(site.logo.src ? { logo: `${site.url}${site.logo.src}` } : {}),
    sameAs: [site.social.instagram.url, site.google.maps],
    // Services confirmed by the owner / Google Business Profile. No prices.
    makesOffer: ["Pet grooming", "Pet bathing", "Aquarium setup", "Fish tank maintenance", "Home delivery"].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };
  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${site.url}/`,
    name: site.name,
    inLanguage: site.locale,
    publisher: { "@id": BUSINESS_ID },
  };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [business, website] });
}

/** Service structured data for a page that describes confirmed services. */
export function servicesJsonLd(path: string, services: readonly { name: string; description: string }[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": services.map((s, i) => ({
      "@type": "Service",
      "@id": `${site.url}${path}#service-${i + 1}`,
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url: `${site.url}${path}`,
      provider: { "@id": BUSINESS_ID },
    })),
  });
}
