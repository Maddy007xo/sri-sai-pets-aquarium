/**
 * About page content.
 *
 * The story is BRAND COPY built on one confirmed fact — the owner's 18 years
 * of experience in the pet and aquarium field (config/site.ts → experience) —
 * and on what customers say in their Google reviews (guidance before and
 * after buying). It is deliberately not a biography: do NOT add the owner's
 * name, a founding year, a hometown, a first pet, milestones, awards or
 * numbers unless the owner supplies and confirms them.
 */
export const about = {
  meta: {
    title: "About Sri Sai Pets & Aquarium — 18 years of experience",
    description:
      "The story of Sri Sai Pets & Aquarium in Tiruvannamalai — pets, aquatics and pet care, built on 18 years of experience in the pet and aquarium field.",
  },

  hero: {
    titleLines: ["About", "Sri Sai."],
    intro: "Sri Sai Pets & Aquarium is a pet store in Tiruvannamalai for pets, aquatics and pet care — built on 18 years of experience in the pet and aquarium field.",
  },

  story: {
    eyebrow: "Our story",
    titleLines: ["18 years of experience.", "A lifelong connection with pets & aquatics."],
    paragraphs: [
      "Sri Sai Pets & Aquarium grew out of a real fondness for pets and aquatic life. Today it is a place where people come to discover them, care for them and enjoy them — shaped by 18 years of experience in the pet and aquarium field.",
      "Those years have taught us that choosing a pet, setting up an aquarium or caring for an animal is never just a purchase. It starts with the right guidance: understanding what each pet, each tank and each home actually needs. And it carries on long after you leave the store.",
      "That is still how we work. Across pets, aquatics and the Pet Spa, the aim is the same — to help you make a thoughtful choice, and to bring a little more life, companionship and beauty into everyday spaces.",
    ],
    closing: "Good care begins with understanding.",
  },

  /** Brand-level themes for the three pillars — feelings, not service promises. */
  pillars: {
    eyebrow: "Three worlds of care",
    title: "One understanding, three worlds.",
    items: [
      { world: "pets", title: "Pets", theme: "Companionship and care.", path: "/pets", media: "heroPets" },
      { world: "aquatics", title: "Aquatics", theme: "Beauty, creativity and aquatic environments.", path: "/aquatics", media: "heroAquatics" },
      { world: "care", title: "Pet Spa & Care", theme: "Cleanliness, comfort and responsible care.", path: "/pet-spa", media: "spaFeature" },
    ],
  },

  /** How the store works — each line is backed by what customers say in reviews. */
  approach: {
    eyebrow: "Our approach",
    title: "How we look after you.",
    items: [
      { title: "Listen first", detail: "Every enquiry starts with what you need — your space, your routine, your pet." },
      { title: "Guide the choice", detail: "Help choosing the right companion, tank or product, so you buy with confidence." },
      { title: "Stay with you", detail: "Advice doesn't stop at the counter. Ask us about care and maintenance after you buy." },
    ],
  },

  voice: {
    eyebrow: "In our customers' words",
    intro: "18 years of experience, shaped by conversations with pet and aquatic enthusiasts.",
  },

  /** Verbatim lines from the business's Instagram bio (@_sai_pets_). */
  inOurWords: ["Find your pawfect companion Here", "Love nd live with Pets"],
} as const;
