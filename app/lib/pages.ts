import { detailPages } from "~/content/en/pages";
import type { Category, DetailPage } from "~/content/types";

/** Pre-rendering can add a trailing slash; compare paths without it. */
export const normalizePath = (p: string) => p.replace(/\/+$/, "") || "/";

/** Detail page → card data for CategoryCard / CategoryGrid. */
export function toCategory(d: DetailPage, index: number): Category {
  return {
    slug: d.slug,
    number: String(index + 1).padStart(2, "0"),
    world: d.world,
    title: d.title,
    summary: d.cardSummary,
    media: d.media,
    path: d.path,
    whatsapp: d.enquiry.whatsapp,
  };
}

export const detailsBySlug = (slugs: string[]) =>
  slugs.map((s) => detailPages.find((d) => d.slug === s)).filter((d): d is DetailPage => Boolean(d));

/**
 * Which "Interested in" option the enquiry form should pre-select when a
 * visitor arrives from a page. Values must match app/content/en/forms.ts.
 */
export const FORM_SERVICE_FOR: Record<string, string> = {
  pets: "General Enquiry",
  dogs: "Dogs",
  cats: "Cats",
  birds: "Birds",
  "small-pets": "Small Pets",
  accessories: "Pet Accessories",
  aquatics: "Aquarium / Fish",
  fish: "Aquarium / Fish",
  aquariums: "Aquarium / Fish",
  aquascaping: "Aquascaping",
  "aquatic-accessories": "Aquarium / Fish",
  "setup-maintenance": "Aquarium Setup",
  care: "Pet Spa / Grooming",
  grooming: "Pet Spa / Grooming",
  bathing: "Pet Bathing",
};
