import type { Category } from "../types";

/**
 * "Explore our world" — equal weight for every part of the business.
 * Every summary is limited to what the business's Google profile, customer
 * reviews and Instagram actually show. Do not add breeds or availability.
 */
export const categories: Category[] = [
  {
    slug: "aquatics",
    number: "01",
    world: "aquatics",
    title: "Aquarium & Fish",
    summary: "Fish, tanks, planted tanks and terrariums — with setup and tank maintenance.",
    media: "aquatics",
    path: "/aquatics",
    whatsapp: "aquatics",
  },
  {
    slug: "dogs",
    number: "02",
    world: "pets",
    title: "Dogs",
    summary: "Dogs, and the food, leashes and care products they need.",
    media: "dogs",
    path: "/pets/dogs",
    whatsapp: "dogs",
  },
  {
    slug: "cats",
    number: "03",
    world: "pets",
    title: "Cats",
    summary: "Cats and kittens, with food and everyday care.",
    media: "cats",
    path: "/pets/cats",
    whatsapp: "cats",
  },
  {
    slug: "birds",
    number: "04",
    world: "pets",
    title: "Birds",
    summary: "Parrots, lovebirds, pigeons and doves — with cages and feed.",
    media: "birds",
    path: "/pets/birds",
    whatsapp: "birds",
  },
  {
    slug: "small-pets",
    number: "05",
    world: "pets",
    title: "Small Pets",
    summary: "Rabbits and other small companions, with habitats and care.",
    media: "smallPets",
    path: "/pets/small-pets",
    whatsapp: "smallPets",
  },
  {
    slug: "accessories",
    number: "06",
    world: "pets",
    title: "Pet Care & Accessories",
    summary: "Pet food, accessories and care products for every companion.",
    media: "storeAisle",
    path: "/pets/accessories",
    whatsapp: "petCare",
  },
];
