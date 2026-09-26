import type { SpaService } from "../types";

/**
 * Pet Spa services — ONLY services confirmed by the business owner
 * (25 Sep 2026: pet grooming and pet bathing). Do not add nail trimming,
 * haircuts, ear/teeth cleaning, packages, home grooming, pickup/drop or
 * anything else until the owner confirms it.
 */
export const spaServices: SpaService[] = [
  {
    slug: "grooming",
    title: "Pet Grooming",
    summary: "Grooming to keep your pet clean and comfortable.",
    media: "grooming",
    whatsapp: "grooming",
    cta: "Book Pet Grooming",
  },
  {
    slug: "bathing",
    title: "Pet Bathing",
    summary: "A proper bath so your pet goes home fresh and clean.",
    media: "bathing",
    whatsapp: "bathing",
    cta: "Book a Pet Bath",
  },
];
