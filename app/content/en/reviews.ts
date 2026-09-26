import type { Review } from "../types";

/**
 * Genuine Google reviews of Sri Sai Pets & Aquarium, copied verbatim from the
 * business's Google profile on 25 Sep 2026 (names and star ratings exactly as
 * shown). Shortened reviews keep the original wording; removed passages are
 * marked "…". Do not edit the wording. To add one, copy it from Google.
 *
 * Aggregate figures (rating, count) live in config/site.ts → google.
 */
export const reviews: Review[] = [
  {
    name: "Helohelo",
    rating: 5,
    text: "Perfect for all kind of pets and aquarium needs. The shop also guides us throughout our sale and even after our purchase on the maintenance",
    excerpt: false,
    topics: ["Pets", "Aquarium", "Guidance"],
  },
  {
    name: "Rajan Kalambur",
    rating: 4,
    text: "Wonderful pet shop, especially parrots, love birds, lovely pigeons, color fishes and supplement foods for all your pet needs. They have varieties of fish tank.",
    excerpt: false,
    topics: ["Birds", "Fish", "Pet food"],
  },
  {
    name: "Lourdusamy Kanagarajan",
    rating: 4,
    text: "Good place to buy your pets. Price reasonable and variety of birds to fish plus rabbits and doves. …",
    excerpt: true,
    topics: ["Pets", "Birds", "Small pets"],
  },
  {
    name: "Srinidhi",
    rating: 5,
    text: "Well kept animals, highly recommend this pet shop!!",
    excerpt: false,
    topics: ["Pet care"],
  },
  {
    name: "saravanan Suresh",
    rating: 5,
    text: "… customer handling is very nice and explain about aquarium how to maintain and how to choose fishes and give proper guidance …",
    excerpt: true,
    topics: ["Aquarium", "Guidance"],
  },
  {
    name: "Sasikala Murugan",
    rating: 5,
    text: "Been a regular customer. The pricing is good and the products are good in quality. They have a large variety of fishes and pets",
    excerpt: false,
    topics: ["Products", "Fish", "Pets"],
  },
  {
    name: "Prabanjani M",
    rating: 4,
    text: "Variety of pets and pet supplies available at affordable rate",
    excerpt: false,
    topics: ["Pets", "Accessories"],
  },
  {
    name: "Vijaya Kumar Vijaya Kumar",
    rating: 5,
    text: "Exotic fishes are available,Reasonable price ,good customer care",
    excerpt: false,
    topics: ["Fish", "Service"],
  },
  {
    name: "sreedevi pradeep",
    rating: 5,
    text: "The best pets shop in Tiruvannamalai, All pets and aquarium fishes available with reasonable price, shop owner and staff are very kind, friendly talk....",
    excerpt: false,
    topics: ["Pets", "Aquarium", "Staff"],
  },
];
