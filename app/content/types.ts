import type { MediaId } from "./media";
import type { WhatsAppContext } from "~/config/whatsapp";

/** Supported content languages. Add "ta" here (and app/content/ta/) for Tamil later. */
export type Locale = "en";

/** The three connected pillars of the brand. */
export type World = "pets" | "aquatics" | "care";

export interface Category {
  slug: string;
  number: string;
  world: World;
  title: string;
  /** One line, verified against the business's own sources. */
  summary: string;
  media: MediaId;
  path: string;
  whatsapp: WhatsAppContext;
}

export interface Review {
  /** Reviewer name exactly as shown on Google. */
  name: string;
  /** Star rating exactly as shown on Google (1–5). */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Verbatim text. Omitted passages are marked with "…". */
  text: string;
  /** True when `text` is a shortened excerpt of the original. */
  excerpt: boolean;
  /** What the review talks about — used to show the whole business. */
  topics: string[];
}

export interface Service {
  title: string;
  detail: string;
  /** Where this was verified. */
  source: string;
}

export interface RealPost {
  media: MediaId;
  /** Where the visitor goes when tapping the tile (optional for photos supplied directly). */
  href?: string;
  label: string;
  platform?: "Instagram" | "Google";
}

export interface SpaService {
  slug: string;
  title: string;
  /** One line. Only confirmed services — do not add unconfirmed ones. */
  summary: string;
  media: MediaId;
  whatsapp: WhatsAppContext;
  cta: string;
}

export interface Differentiator {
  title: string;
  detail: string;
  /** Verbatim evidence from a Google review. */
  quote: string;
  reviewer: string;
}

export interface PageMeta {
  /** Search title. "| Sri Sai Pets & Aquarium" is appended only if the business name is missing. */
  title: string;
  description: string;
}

export interface Highlight {
  title: string;
  detail: string;
  /** Where the point is verified (kept for maintainers; not shown). */
  source: string;
  /** Optional link to a related page. */
  path?: string;
}

export interface SplitFeature {
  eyebrow: string;
  title: string;
  body: string;
  media: MediaId;
  /** Show the "Illustrative image" label while the photo is stock. */
  markStock?: boolean;
  /** Optional verbatim review excerpt shown with the feature. */
  quote?: { text: string; reviewer: string };
  cta?: { label: string; path: string };
}

/** A pillar landing page: Pets, Aquatics or Pet Spa. */
export interface PillarPage {
  key: World;
  path: string;
  meta: PageMeta;
  eyebrow: string;
  titleLines: readonly string[];
  intro: string;
  /** Neutral one-line summary used when linking to this pillar from elsewhere. */
  summary: string;
  media: MediaId;
  exploreTitle: string;
  /** Slugs of the detail pages shown as the main category cards. */
  explore: string[];
  feature?: SplitFeature;
  enquiry: { title: string; body: string; whatsapp: WhatsAppContext };
}

/** A detail page inside a pillar (e.g. /pets/dogs). */
export interface DetailPage {
  slug: string;
  path: string;
  world: World;
  meta: PageMeta;
  /** Short name used on cards and breadcrumbs. */
  title: string;
  titleLines: readonly string[];
  intro: string;
  media: MediaId;
  /** Label the hero photo as illustrative (use when it sits next to a service claim). */
  markHeroStock?: boolean;
  cardSummary: string;
  highlightsTitle: string;
  highlights: Highlight[];
  feature?: SplitFeature;
  enquiry: { title: string; body: string; whatsapp: WhatsAppContext; cta: string };
  /** Slugs of related detail pages (same or other pillar). */
  /** Page name used to open the H1 when it differs from `title` (e.g. "Aquarium Setup & Maintenance"). */
  heading?: string;
  /** Confirmed services described on this page — emitted as Service structured data. */
  services?: readonly { name: string; description: string }[];
  related: string[];
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface Item {
  slug: string;
  name: string;
  category: string;
  media: MediaId;
  specs: SpecRow[];
  /** Shown as-is; use "[PRICE]" until a verified price exists. */
  price: string;
}

export interface Project {
  slug: string;
  /** Use "[PROJECT NAME]" until a real, approved project is supplied. */
  name: string;
  type: string;
  location: string;
  size: string;
  concept: string;
  media: MediaId;
}

export interface SelectOption {
  value: string;
  label: string;
}
