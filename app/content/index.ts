/**
 * Content entry point. Components read copy through `useContent()` so a
 * second language (e.g. Tamil) can be added by creating app/content/ta/
 * with the same shape and registering it below — no component changes.
 */
import type { Locale } from "./types";
import { home } from "./en/home";
import { categories } from "./en/categories";
import { reviews } from "./en/reviews";
import { services } from "./en/services";
import { realPosts } from "./en/real";
import { spaServices } from "./en/spa";
import { differentiators } from "./en/why";
import { about } from "./en/about";
import { enquiryForm } from "./en/forms";
import { ui } from "./en/ui";
import { sampleItem, sampleProject } from "./en/samples";

const en = { home, about, categories, reviews, services, spaServices, differentiators, realPosts, enquiryForm, ui, sampleItem, sampleProject };

export type Content = typeof en;

const byLocale: Record<Locale, Content> = { en };

export const defaultLocale: Locale = "en";

export function getContent(locale: Locale = defaultLocale): Content {
  return byLocale[locale];
}

/** Hook form kept for when locale becomes route-driven (e.g. /ta/...). */
export function useContent(): Content {
  return getContent(defaultLocale);
}
