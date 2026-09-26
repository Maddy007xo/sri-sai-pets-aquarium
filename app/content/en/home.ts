/**
 * Homepage copy (English). Positioning: one premium brand, three connected
 * pillars — Pet Life, Aquatic Life and Pet Care. Business facts live in
 * config/site.ts; every claim here is backed by the business's own sources
 * (Google profile, Instagram, customer reviews, owner confirmation).
 */
export const home = {
  hero: {
    eyebrow: "Pets · Aquatics · Care — Tiruvannamalai",
    titleLines: ["Everything for", "the lives you love."],
    copy: "Pets, birds, fish and aquariums, pet grooming and bathing — with the food, accessories and guidance to care for them, all under one roof.",
    panels: {
      pets: { number: "01", label: "Pet Life", cta: "Explore Pets", path: "/pets" },
      aquatics: { number: "02", label: "Aquatic Life", cta: "Explore Aquatics", path: "/aquatics" },
      care: { number: "03", label: "Pet Care", cta: "Pet Spa & Grooming", path: "/pet-spa" },
    },
    secondaryCta: "Visit the store",
  },
  intro: {
    number: "02",
    eyebrow: "Sri Sai Pets & Aquarium",
    statement: ["One place for the pets you love,", "the water they live in,", "and the care they deserve."],
    /** Uses only the confirmed fact: 18 years of experience in the pet and aquarium field. */
    experience: {
      title: ["18 years of experience.", "Three worlds of care."],
      body: "At Sri Sai, pets, aquatics and pet care aren't separate counters. They come from one understanding of companionship, living water and care — the same understanding behind every conversation, recommendation and customer relationship.",
      link: "Our story",
    },
    pillars: [
      { world: "pets", title: "Pets", theme: "Companionship and care.", detail: "Dogs, cats, birds and small pets — with food and accessories.", path: "/pets" },
      { world: "aquatics", title: "Aquatics", theme: "Beauty, creativity and aquatic environments.", detail: "Fish, aquariums, planted tanks and terrariums — with setup and maintenance.", path: "/aquatics" },
      { world: "care", title: "Pet Spa & Care", theme: "Cleanliness, comfort and responsible care.", detail: "Pet grooming and bathing, plus guidance before and after you buy.", path: "/pet-spa" },
    ],
  },
  explore: {
    number: "03",
    eyebrow: "Explore our world",
    titleLines: ["Living spaces.", "Living companions."],
    intro:
      "Whether you're looking for a companion, a new tank or the right food and accessories, start here.",
    servicesLabel: "Also at Sri Sai",
  },
  spa: {
    number: "04",
    eyebrow: "Pet Spa & Grooming",
    titleLines: ["Fresh, clean", "and cared for."],
    lead: "Because looking after them is part of loving them.",
    body: "Sri Sai offers pet grooming and bathing. Message us on WhatsApp with your pet and a preferred time, and we'll confirm the details with you.",
    primaryCta: "Book a Grooming Session",
    secondaryCta: "Book a Pet Bath",
    servicesLabel: "Our spa services",
  },
  real: {
    number: "05",
    eyebrow: "From our store",
    title: "Real moments at Sri Sai.",
    intro: "Photos from our own Instagram and Google profile.",
    follow: "Follow us on Instagram",
  },
  voices: {
    number: "06",
    eyebrow: "Customer Voices",
    titleLines: ["Real experiences from", "the Sri Sai community."],
    intro: "18 years of experience, shaped by conversations with pet and aquatic enthusiasts.",
    viewAll: "View all reviews on Google",
    write: "Write a review",
    sourceNote: "Reviews shown verbatim from Google. Shortened reviews are marked with “…”.",
  },
  why: {
    number: "07",
    eyebrow: "Why Sri Sai",
    title: "In our customers' words.",
    intro: "What people mention most in their Google reviews.",
    alsoLabel: "Plus",
    also: ["Pet grooming & bathing", "Aquarium setup", "Tank maintenance", "Home delivery"],
  },
  visit: {
    number: "08",
    eyebrow: "Visit us",
    titleLines: ["Come and meet", "them in person."],
    intro: "Drop in to see our pets, birds and fish, book a grooming or bath, or get in touch before you visit.",
    directions: "Get directions",
    google: "Visit us on Google",
    instagram: "Follow us on Instagram",
    call: "Call the store",
    spa: "Book Pet Grooming",
    whatsapp: "WhatsApp us",
    hoursTitle: "Opening hours",
    addressTitle: "Address",
    contactTitle: "Contact",
    hoursNote: "Hours as listed on Google. Holiday hours may differ.",
  },
} as const;
