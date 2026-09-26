import type { PageMeta } from "../types";

/**
 * Search titles and descriptions for the general pages. Pillar and detail
 * pages keep theirs next to their content (en/pages.ts), About in en/about.ts.
 *
 * Rules (docs/SEO-SOURCE-OF-TRUTH.md): describe the actual page, mention
 * Tiruvannamalai only where it reads naturally, keep the full business name
 * "Sri Sai Pets & Aquarium", and make no ranking or "best" claims.
 */
export const pageSeo = {
  home: {
    title: "Sri Sai Pets & Aquarium — Pets, Aquariums & Pet Grooming in Tiruvannamalai",
    description:
      "A pet shop and aquarium in Chettikulam, Tiruvannamalai — pets and aquarium fish, pet food and accessories, aquarium setup and maintenance, and pet grooming and bathing.",
  },
  services: {
    title: "Services — Pets, Aquariums & Pet Care | Sri Sai Pets & Aquarium",
    description:
      "Pets and pet supplies, fish and aquariums with setup and tank maintenance, pet grooming and bathing, and home delivery — all in one place at Sri Sai Pets & Aquarium.",
  },
  gallery: {
    title: "Gallery | Sri Sai Pets & Aquarium, Tiruvannamalai",
    description:
      "Photos from inside Sri Sai Pets & Aquarium, shared on our Instagram and Google profile, plus illustrative images of the pets, aquariums and pet care we love.",
  },
  reviews: {
    title: "Customer Reviews | Sri Sai Pets & Aquarium, Tiruvannamalai",
    description:
      "Read what customers say about Sri Sai Pets & Aquarium on Google — genuine reviews shown word for word, with each reviewer's own star rating.",
  },
  contact: {
    title: "Contact & Directions | Sri Sai Pets & Aquarium, Tiruvannamalai",
    description:
      "Find Sri Sai Pets & Aquarium at Chettikulam, Annamalai R.F., Tiruvannamalai. Opening hours, phone, directions and an enquiry form for pets, aquariums and pet grooming.",
  },
  notFound: {
    title: "Page not found | Sri Sai Pets & Aquarium",
    description: "This page does not exist or has moved. Explore pets, aquatics and pet care at Sri Sai Pets & Aquarium.",
  },
} satisfies Record<string, PageMeta>;
