import type { DetailPage, PillarPage } from "../types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PAGE CONTENT — pillar landing pages and their detail pages.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Every statement is limited to what the business's own sources support:
 *   • Google Business Profile (owner update: "all types of pets", home
 *     delivery, maintenance of fish tanks, aquarium setup at workspaces)
 *   • Google reviews (see en/reviews.ts)
 *   • Instagram @_sai_pets_ (planted tanks, terrariums, product categories
 *     "Pets · Aquarium · Pet Food · Accessories · Care Products")
 *   • Owner confirmation (25 Sep 2026): pet grooming and pet bathing ONLY
 *   • Owner photos on Google (store aisle: food, leashes, aquarium plants and
 *     decorations; bird cages)
 *
 *  Do NOT add breeds, species lists, stock, prices, brands, packages or
 *  guarantees. Pet Spa copy must not name animal types.
 */

// ── Pillar landing pages ─────────────────────────────────────────────────────

export const pillarPages: PillarPage[] = [
  {
    key: "pets",
    path: "/pets",
    meta: {
      title: "Pet Shop in Tiruvannamalai — Dogs, Cats & Birds | Sri Sai Pets & Aquarium",
      description:
        "Dogs, cats, birds and small pets, with pet food, accessories and care products — and guidance before and after you buy. Sri Sai Pets & Aquarium, Tiruvannamalai.",
    },
    eyebrow: "Pets",
    titleLines: ["Pets &", "companions."],
    intro:
      "Dogs, cats, birds and small pets — and the food, accessories and care products to look after them. Visit the store or send us an enquiry to ask what's in at the moment.",
    summary: "Companions, and the essentials to care for them.",
    media: "heroPets",
    exploreTitle: "Explore Pets",
    explore: ["dogs", "cats", "birds", "small-pets"],
    feature: {
      eyebrow: "Pet Care & Accessories",
      title: "Everything they need, on our shelves.",
      body: "Pet food, accessories and care products for every companion — ask us for help choosing, and about home delivery.",
      media: "storeAisle",
      cta: { label: "Pet Care & Accessories", path: "/pets/accessories" },
    },
    enquiry: {
      title: "Looking for a companion?",
      body: "Tell us what you're looking for and we'll let you know what we have.",
      whatsapp: "pets",
    },
  },
  {
    key: "aquatics",
    path: "/aquatics",
    meta: {
      title: "Aquarium & Fish Shop in Tiruvannamalai | Sri Sai Pets & Aquarium",
      description:
        "Aquarium fish, fish tanks, planted tanks and accessories — with aquarium setup at homes and workspaces and fish tank maintenance, from Sri Sai Pets & Aquarium.",
    },
    eyebrow: "Aquatics",
    titleLines: ["Aquatic", "life."],
    intro:
      "Fish, aquariums, planted tanks and terrariums — with aquarium setup at homes and workspaces, and maintenance of fish tanks.",
    summary: "Fish, aquariums, planted tanks and aquarium care.",
    media: "heroAquatics",
    exploreTitle: "Explore Aquatics",
    explore: ["fish", "aquariums", "aquascaping", "aquatic-accessories", "setup-maintenance"],
    feature: {
      eyebrow: "Guidance",
      title: "Help choosing, and caring for, your tank.",
      body: "Customers tell us they value the advice — from choosing fish to keeping a tank well maintained.",
      media: "plantedDetail",
      markStock: true,
      quote: {
        text: "explain about aquarium how to maintain and how to choose fishes and give proper guidance",
        reviewer: "saravanan Suresh",
      },
      cta: { label: "Setup & Maintenance", path: "/aquatics/setup-maintenance" },
    },
    enquiry: {
      title: "Planning a tank?",
      body: "Tell us about your space or the fish you're interested in.",
      whatsapp: "aquatics",
    },
  },
  {
    key: "care",
    path: "/pet-spa",
    meta: {
      title: "Pet Spa & Care — Grooming and Bathing | Sri Sai Pets & Aquarium",
      description:
        "Pet grooming and pet bathing at Sri Sai Pets & Aquarium in Tiruvannamalai. Tell us what kind of pet you have and a preferred time, and we'll confirm the details.",
    },
    eyebrow: "Pet Spa & Care",
    titleLines: ["Pet Spa &", "Grooming."],
    intro: "Because looking after them is part of loving them. Sri Sai offers pet grooming and bathing.",
    summary: "Pet grooming and pet bathing.",
    media: "heroCare",
    exploreTitle: "Our spa services",
    explore: ["grooming", "bathing"],
    enquiry: {
      title: "Book a spa session",
      body: "Tell us what kind of pet you have and a preferred time, and we'll confirm the details with you.",
      whatsapp: "petSpa",
    },
  },
];

// ── Detail pages ─────────────────────────────────────────────────────────────

const guidance = {
  title: "Guidance",
  detail: "Help choosing, and advice after you take them home.",
  source: "Google reviews (Helohelo, saravanan Suresh)",
};

const spaLink = {
  title: "Pet grooming & bathing",
  detail: "Tell us what kind of pet you have and we'll confirm the details.",
  source: "Owner confirmation (25 Sep 2026)",
  path: "/pet-spa",
};

export const detailPages: DetailPage[] = [
  // Pets
  {
    slug: "dogs",
    path: "/pets/dogs",
    world: "pets",
    title: "Dogs",
    meta: {
      title: "Dogs & Dog Supplies | Sri Sai Pets & Aquarium",
      description: "Dogs and dog-care essentials — food, leashes, accessories and care products — with guidance when you need it. Ask Sri Sai Pets & Aquarium what's in.",
    },
    titleLines: ["For the dogs", "in your life."],
    intro: "Whether you're welcoming a dog home or looking after one already, visit Sri Sai for companions and the everyday essentials that go with them.",
    media: "dogs",
    cardSummary: "Dogs, and the food, leashes and care products they need.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Food & care products", detail: "Pet food and care products for your dog.", source: "Instagram product categories" },
      { title: "Leashes & accessories", detail: "Everyday accessories, on the shelves at the store.", source: "Owner photo on Google (store aisle)" },
      spaLink,
      guidance,
    ],
    feature: {
      eyebrow: "In store",
      title: "Everyday essentials.",
      body: "Food, leashes and care products line the aisles at Sri Sai — ask us to help you choose.",
      media: "storeAisle",
      cta: { label: "Pet Care & Accessories", path: "/pets/accessories" },
    },
    enquiry: { title: "Ask about dogs", body: "Tell us what you're looking for and we'll let you know what we have.", whatsapp: "dogs", cta: "Send an Enquiry" },
    related: ["cats", "accessories", "grooming"],
  },
  {
    slug: "cats",
    path: "/pets/cats",
    world: "pets",
    title: "Cats",
    meta: {
      title: "Cats & Kittens | Sri Sai Pets & Aquarium",
      description: "Cats and kittens, with cat food, accessories and everyday care products. Visit Sri Sai Pets & Aquarium in Tiruvannamalai or send an enquiry.",
    },
    titleLines: ["For the cats", "who run the house."],
    intro: "For cat lovers — companions and the everyday care that goes with them. Visit the store or send us an enquiry.",
    media: "cats",
    cardSummary: "Cats and kittens, with food and everyday care.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Food & care products", detail: "Pet food and care products for your cat.", source: "Instagram product categories" },
      { title: "Accessories", detail: "Everyday accessories, available at the store.", source: "Instagram product categories" },
      spaLink,
      guidance,
    ],
    feature: {
      eyebrow: "From our Instagram",
      title: "Seen at Sri Sai.",
      body: "A Persian kitten shared on our Instagram in September 2026. Follow us to see what's new at the store.",
      media: "igKitten",
      cta: { label: "Gallery", path: "/gallery" },
    },
    enquiry: { title: "Ask about cats", body: "Tell us what you're looking for and we'll let you know what we have.", whatsapp: "cats", cta: "Send an Enquiry" },
    related: ["dogs", "accessories", "bathing"],
  },
  {
    slug: "birds",
    path: "/pets/birds",
    world: "pets",
    title: "Birds",
    meta: {
      title: "Birds — Parrots, Lovebirds & More | Sri Sai Pets & Aquarium",
      description: "Birds, bird cages and feed. Customers mention parrots, lovebirds, pigeons and doves in their Google reviews — ask Sri Sai Pets & Aquarium what's in this week.",
    },
    titleLines: ["Colour, song", "and company."],
    intro: "Birds bring life to a home. In their Google reviews, customers mention parrots, lovebirds, pigeons and doves at Sri Sai.",
    media: "birds",
    cardSummary: "Parrots, lovebirds, pigeons and doves — with cages and feed.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Birds", detail: "Parrots, lovebirds, pigeons and doves are mentioned by customers.", source: "Google reviews (Rajan Kalambur, Lourdusamy Kanagarajan)" },
      { title: "Cages", detail: "Bird cages at the store.", source: "Owner photos on Google" },
      { title: "Feed & supplements", detail: "Food and supplements for your birds.", source: "Google review (Rajan Kalambur)" },
      guidance,
    ],
    feature: {
      eyebrow: "Customer voice",
      title: "Parrots, lovebirds and pigeons.",
      body: "Ask us what's in when you visit — and for help choosing a cage and feed.",
      media: "birdsLovebirds",
      markStock: true,
      quote: {
        text: "Wonderful pet shop, especially parrots, love birds, lovely pigeons, color fishes and supplement foods for all your pet needs.",
        reviewer: "Rajan Kalambur",
      },
    },
    enquiry: { title: "Ask about birds", body: "Tell us what you're looking for and we'll let you know what we have.", whatsapp: "birds", cta: "Send an Enquiry" },
    related: ["small-pets", "accessories", "fish"],
  },
  {
    slug: "small-pets",
    path: "/pets/small-pets",
    world: "pets",
    title: "Small Pets",
    meta: {
      title: "Rabbits & Small Pets | Sri Sai Pets & Aquarium",
      description: "Small pets including rabbits, with habitats and care products. Ask Sri Sai Pets & Aquarium in Tiruvannamalai what's available at the moment.",
    },
    titleLines: ["Small pets,", "big company."],
    intro: "Small pets make wonderful companions. Customers mention rabbits at Sri Sai — ask us what's in when you visit.",
    media: "smallPets",
    cardSummary: "Rabbits and other small companions, with habitats and care.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Rabbits", detail: "Rabbits are mentioned by customers in their reviews.", source: "Google review (Lourdusamy Kanagarajan)" },
      { title: "Habitats", detail: "Habitats set up at the store.", source: "Instagram @_sai_pets_ (Sep 2026)" },
      { title: "Food & care products", detail: "Everyday care for small pets.", source: "Instagram product categories" },
      guidance,
    ],
    feature: {
      eyebrow: "From our Instagram",
      title: "A home to suit them.",
      body: "A small-pet habitat set up at Sri Sai, shared on our Instagram in September 2026.",
      media: "igHabitat",
      cta: { label: "Gallery", path: "/gallery" },
    },
    enquiry: { title: "Ask about small pets", body: "Tell us what you're looking for and we'll let you know what we have.", whatsapp: "smallPets", cta: "Send an Enquiry" },
    related: ["birds", "accessories", "cats"],
  },
  {
    slug: "accessories",
    path: "/pets/accessories",
    world: "pets",
    title: "Pet Care & Accessories",
    meta: {
      title: "Pet Food & Accessories in Tiruvannamalai | Sri Sai Pets & Aquarium",
      description: "Pet food, leashes, cages, accessories and care products for every companion — with help choosing and home delivery. Visit the store in Chettikulam, Tiruvannamalai.",
    },
    titleLines: ["Pet care &", "accessories."],
    intro: "Food, accessories and care products for every companion. There's no online shop — visit the store, or ask us what's in.",
    media: "storeAisle",
    cardSummary: "Pet food, accessories and care products for every companion.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Pet food", detail: "Ask us which food suits your pet.", source: "Instagram product categories; Google reviews" },
      { title: "Accessories", detail: "Leashes, cages and everyday accessories.", source: "Owner photos on Google" },
      { title: "Care products", detail: "Everyday care products for your companion at home.", source: "Instagram product categories" },
      { title: "Home delivery", detail: "Delivery available — ask us about your area.", source: "Google Business Profile (owner update)" },
    ],
    feature: {
      eyebrow: "Pet Care & Accessories",
      title: "Chosen with you.",
      body: "Not sure what your pet needs? Customers tell us the team is happy to guide them.",
      media: "petAccessories",
      markStock: true,
      quote: { text: "Variety of pets and pet supplies available at affordable rate", reviewer: "Prabanjani M" },
    },
    enquiry: { title: "Ask about pet care", body: "Tell us what you need and we'll let you know what we have.", whatsapp: "petCare", cta: "Send an Enquiry" },
    related: ["dogs", "cats", "aquatic-accessories"],
  },

  // Aquatics
  {
    slug: "fish",
    path: "/aquatics/fish",
    world: "aquatics",
    title: "Fish",
    meta: {
      title: "Aquarium Fish in Tiruvannamalai | Sri Sai Pets & Aquarium",
      description: "Colourful and exotic aquarium fish, fish food and help choosing the right fish for your tank. Visit Sri Sai Pets & Aquarium to see what's in the tanks.",
    },
    titleLines: ["Colour, calm", "and movement."],
    intro: "Fish bring a tank to life. Customers mention colourful and exotic fish at Sri Sai — and the help they get choosing them.",
    media: "angelfish",
    cardSummary: "Colourful and exotic fish, with fish food and advice.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Colourful & exotic fish", detail: "Customers mention colourful and exotic fish in their reviews.", source: "Google reviews (Vijaya Kumar Vijaya Kumar, Rajan Kalambur)" },
      { title: "Fish food", detail: "Ask us which food suits the fish in your tank.", source: "Google review (Rahul Rahul)" },
      { title: "Help choosing", detail: "Advice on choosing fish for your tank.", source: "Google review (saravanan Suresh)", path: "/aquatics/setup-maintenance" },
      { title: "Tank maintenance", detail: "We maintain fish tanks — ask us about yours.", source: "Google Business Profile (owner update)", path: "/aquatics/setup-maintenance" },
    ],
    feature: {
      eyebrow: "Customer voice",
      title: "Exotic fishes, good care.",
      body: "Visit the store to see what's in the tanks this week.",
      media: "neonTetra",
      markStock: true,
      quote: { text: "Exotic fishes are available,Reasonable price ,good customer care", reviewer: "Vijaya Kumar Vijaya Kumar" },
    },
    enquiry: { title: "Ask about fish", body: "Tell us about your tank or the fish you're interested in.", whatsapp: "fish", cta: "Send an Enquiry" },
    related: ["aquariums", "aquatic-accessories", "setup-maintenance"],
  },
  {
    slug: "aquariums",
    path: "/aquatics/aquariums",
    world: "aquatics",
    title: "Aquariums",
    meta: {
      title: "Fish Tanks, Planted Tanks & Terrariums | Sri Sai Pets & Aquarium",
      description: "Fish tanks, planted aquariums and terrariums for homes and workspaces, with aquarium setup and fish tank maintenance available from Sri Sai Pets & Aquarium.",
    },
    titleLines: ["A living", "centrepiece."],
    intro: "Fish tanks for homes and workspaces — including planted tanks and terrariums — with setup and maintenance when you need it.",
    media: "homePlanted",
    cardSummary: "Fish tanks, planted tanks and terrariums for homes and workspaces.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Fish tanks", detail: "A variety of fish tanks.", source: "Google reviews (Rajan Kalambur, Ashok Kumar)" },
      { title: "Planted tanks", detail: "Tanks with live plants.", source: "Instagram @_sai_pets_", path: "/aquatics/aquascaping" },
      { title: "Terrariums", detail: "Small planted worlds under glass.", source: "Instagram @_sai_pets_" },
      { title: "Setup", detail: "Aquariums set up at homes and workspaces.", source: "Google Business Profile (owner update)", path: "/aquatics/setup-maintenance" },
    ],
    feature: {
      eyebrow: "Setup",
      title: "Set up where it belongs.",
      body: "Sri Sai sets up aquariums at homes and workspaces. Tell us about your space.",
      media: "plantedWithFish",
      markStock: true,
      cta: { label: "Setup & Maintenance", path: "/aquatics/setup-maintenance" },
    },
    enquiry: { title: "Ask about aquariums", body: "Tell us about your space and what you have in mind.", whatsapp: "aquariums", cta: "Send an Enquiry" },
    related: ["aquascaping", "setup-maintenance", "fish"],
  },
  {
    slug: "aquascaping",
    path: "/aquatics/aquascaping",
    world: "aquatics",
    title: "Aquascaping",
    meta: {
      title: "Aquascaping & Planted Aquariums | Sri Sai Pets & Aquarium",
      description: "Planted tanks and living underwater landscapes of aquatic plants, plus terrariums. Talk to Sri Sai Pets & Aquarium in Tiruvannamalai about your layout.",
    },
    titleLines: ["Underwater", "landscapes."],
    intro: "Aquascaping turns a tank into a living landscape of plants, stone and wood. Ask us about planted tanks and terrariums.",
    media: "aquatics",
    cardSummary: "Planted tanks and living underwater landscapes.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Planted tanks", detail: "Tanks designed around live plants.", source: "Instagram @_sai_pets_ (plantation tanks)" },
      { title: "Live plants", detail: "Aquatic plants for your layout.", source: "Instagram @_sai_pets_ (plantation tanks)" },
      { title: "Terrariums", detail: "Small planted worlds under glass.", source: "Instagram @_sai_pets_" },
      { title: "Setup & maintenance", detail: "Setup at homes and workspaces, and tank maintenance.", source: "Google Business Profile (owner update)", path: "/aquatics/setup-maintenance" },
    ],
    feature: {
      eyebrow: "Planted tanks",
      title: "Plants, stone and light.",
      body: "A planted tank is a small ecosystem as much as a display. Ask us to help you plan one.",
      media: "rimlessAquascape",
      markStock: true,
    },
    enquiry: { title: "Plan a planted tank", body: "Tell us about the space and the look you'd like.", whatsapp: "aquascaping", cta: "Send an Enquiry" },
    related: ["aquariums", "setup-maintenance", "aquatic-accessories"],
  },
  {
    slug: "aquatic-accessories",
    path: "/aquatics/accessories",
    world: "aquatics",
    title: "Aquatic Accessories",
    meta: {
      title: "Aquarium Accessories, Plants & Fish Food | Sri Sai Pets & Aquarium",
      description: "Aquarium plants, decorations, fish food and fish tanks — ask what suits your tank, with home delivery available. Sri Sai Pets & Aquarium, Tiruvannamalai.",
    },
    titleLines: ["Everything", "around the tank."],
    intro: "From aquarium plants and decorations to fish food — visit the store, or ask us what's in.",
    media: "storeAisle",
    cardSummary: "Aquarium plants, decorations and fish food.",
    highlightsTitle: "At Sri Sai",
    highlights: [
      { title: "Plants & decorations", detail: "Aquarium plants and decorations at the store.", source: "Owner photo on Google (store aisle)" },
      { title: "Fish food", detail: "Ask us which food suits the fish in your tank.", source: "Google review (Rahul Rahul)" },
      { title: "Fish tanks", detail: "A variety of fish tanks.", source: "Google reviews", path: "/aquatics/aquariums" },
      { title: "Home delivery", detail: "Delivery available — ask us about your area.", source: "Google Business Profile (owner update)" },
    ],
    feature: {
      eyebrow: "For your tank",
      title: "Plants, décor and food.",
      body: "Aquarium plants, decorations and fish food — ask us what suits your tank.",
      media: "plantDetail",
      markStock: true,
    },
    enquiry: { title: "Ask about accessories", body: "Tell us what you need for your tank.", whatsapp: "aquaticAccessories", cta: "Send an Enquiry" },
    heading: "Aquarium Accessories",
    related: ["fish", "aquariums", "accessories"],
  },
  {
    slug: "setup-maintenance",
    path: "/aquatics/setup-maintenance",
    world: "aquatics",
    title: "Setup & Maintenance",
    meta: {
      title: "Aquarium Setup & Maintenance in Tiruvannamalai | Sri Sai Pets & Aquarium",
      description: "Aquarium setup at homes and workspaces, fish tank maintenance and aftercare advice. Tell Sri Sai Pets & Aquarium about your space or your tank.",
    },
    titleLines: ["Set up well.", "Kept well."],
    intro: "Sri Sai sets up aquariums at homes and workspaces, and maintains fish tanks. Tell us about your space or your tank.",
    media: "rimlessTank",
    markHeroStock: true,
    cardSummary: "Aquarium setup at homes and workspaces, and tank maintenance.",
    highlightsTitle: "What we do",
    highlights: [
      { title: "Aquarium setup", detail: "At homes and workspaces.", source: "Google Business Profile (owner update)" },
      { title: "Tank maintenance", detail: "We maintain fish tanks — ask us about yours.", source: "Google Business Profile (owner update)" },
      { title: "Aftercare advice", detail: "Guidance on maintenance after you buy.", source: "Google review (Helohelo)" },
      { title: "Home delivery", detail: "Delivery available — ask us about your area.", source: "Google Business Profile (owner update)" },
    ],
    feature: {
      eyebrow: "Customer voice",
      title: "Support after you buy.",
      body: "Details for each setup or maintenance visit are agreed with you directly.",
      media: "homePlanted",
      markStock: true,
      quote: {
        text: "The shop also guides us throughout our sale and even after our purchase on the maintenance",
        reviewer: "Helohelo",
      },
    },
    enquiry: { title: "Discuss a setup or maintenance", body: "Tell us about your space or your tank and we'll get back to you.", whatsapp: "aquariumSetup", cta: "Send an Enquiry" },
    heading: "Aquarium Setup & Maintenance",
    services: [
      { name: "Aquarium setup", description: "Aquarium setup at homes and workspaces by Sri Sai Pets & Aquarium." },
      { name: "Fish tank maintenance", description: "Maintenance of fish tanks, with aftercare advice after you buy." },
    ],
    related: ["aquariums", "aquascaping", "fish"],
  },

  // Pet Spa — ONLY grooming and bathing; no animal types named.
  {
    slug: "grooming",
    path: "/pet-spa/grooming",
    world: "care",
    title: "Pet Grooming",
    meta: {
      title: "Pet Grooming in Tiruvannamalai | Sri Sai Pets & Aquarium",
      description: "Pet grooming to keep your pet clean and comfortable. Tell Sri Sai Pets & Aquarium what kind of pet you have and a preferred time, and we'll confirm the details.",
    },
    titleLines: ["Pet", "grooming."],
    intro: "Grooming to keep your pet clean and comfortable. Tell us what kind of pet you have and a preferred time, and we'll confirm the details with you.",
    media: "grooming",
    markHeroStock: true,
    cardSummary: "Grooming to keep your pet clean and comfortable.",
    highlightsTitle: "How to book",
    highlights: [
      { title: "Get in touch", detail: "Send an enquiry or call the store.", source: "Site enquiry flow" },
      { title: "Tell us about your pet", detail: "Tell us what kind of pet you have.", source: "Owner instruction" },
      { title: "Choose a time", detail: "Share a preferred date and time.", source: "Site enquiry flow" },
      { title: "We confirm", detail: "We'll confirm the details with you.", source: "Approved Phase 1 copy" },
    ],
    enquiry: { title: "Enquire about Pet Grooming", body: "Tell us what kind of pet you have and a preferred time.", whatsapp: "grooming", cta: "Enquire about Pet Grooming" },
    services: [
      { name: "Pet grooming", description: "Grooming to keep your pet clean and comfortable. Tell us what kind of pet you have and a preferred time, and we'll confirm the details." },
    ],
    related: ["bathing", "accessories"],
  },
  {
    slug: "bathing",
    path: "/pet-spa/bathing",
    world: "care",
    title: "Pet Bathing",
    meta: {
      title: "Pet Bathing in Tiruvannamalai | Sri Sai Pets & Aquarium",
      description: "A proper bath so your pet goes home fresh and clean. Tell Sri Sai Pets & Aquarium what kind of pet you have and a preferred time, and we'll confirm the details.",
    },
    titleLines: ["Pet", "bathing."],
    intro: "A proper bath so your pet goes home fresh and clean. Tell us what kind of pet you have and a preferred time, and we'll confirm the details with you.",
    media: "bathing",
    markHeroStock: true,
    cardSummary: "A proper bath so your pet goes home fresh and clean.",
    highlightsTitle: "How to book",
    highlights: [
      { title: "Get in touch", detail: "Send an enquiry or call the store.", source: "Site enquiry flow" },
      { title: "Tell us about your pet", detail: "Tell us what kind of pet you have.", source: "Owner instruction" },
      { title: "Choose a time", detail: "Share a preferred date and time.", source: "Site enquiry flow" },
      { title: "We confirm", detail: "We'll confirm the details with you.", source: "Approved Phase 1 copy" },
    ],
    enquiry: { title: "Enquire about Pet Bathing", body: "Tell us what kind of pet you have and a preferred time.", whatsapp: "bathing", cta: "Enquire about Pet Bathing" },
    services: [
      { name: "Pet bathing", description: "A proper bath so your pet goes home fresh and clean. Tell us what kind of pet you have and a preferred time, and we'll confirm the details." },
    ],
    related: ["grooming", "accessories"],
  },
];

export const findDetail = (slug: string) => detailPages.find((p) => p.slug === slug);
export const findDetailByPath = (path: string) => detailPages.find((p) => p.path === path);
export const findPillarByPath = (path: string) => pillarPages.find((p) => p.path === path);
