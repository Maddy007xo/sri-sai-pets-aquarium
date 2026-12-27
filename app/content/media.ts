/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  IMAGE REGISTRY — every photograph on the site is referenced from here.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Components never import image files directly; they ask for a media id
 *  (e.g. <Media id="heroPets" />). To replace a photo you only edit this file.
 *  Source/licence details for every stock photo: docs/IMAGE-SOURCES.md
 *  (regenerate with `npm run docs:images`).
 *
 *  status — what visitors see follows it automatically:
 *   • "real"        — genuine Sri Sai content (see `source`). Shown plainly, no
 *                     label; featured in "From our store" when it has a `label`.
 *   • "stock"       — licensed stock (Unsplash / Pexels), stored locally. NEVER
 *                     presented as Sri Sai's store, pets, customers, staff or
 *                     work; in the Gallery it sits under "Illustrative imagery".
 *                     Every stock entry must have a full `source`.
 *   • "placeholder" — no photo yet: a designed "coming soon"
 *                     frame at the size the real photo will use (no layout shift).
 *
 *  HOW TO REPLACE A STOCK IMAGE WITH A REAL ONE
 *   1. Put the photo in app/assets/images/sri-sai/ (JPG, ideally ≥ 2400px wide).
 *   2. Point the entry's import at it (keep the `?responsive` suffix; for a
 *      small original add `&maxw=<its width>` so it is never upscaled).
 *   3. Set status: "real", update `alt`, and set `source` to where it came from.
 *   4. Optionally add `label` (and `href`) so it is featured in the Gallery.
 *  Stock files live in app/assets/images/stock/{pets,aquatics,spa,editorial}/;
 *  AVIF, WebP and JPEG sizes are generated at build time (vite-imagetools).
 *  Sizes: photos that are never shown full-width (cards, splits, gallery) are
 *  capped at 1600px with `&maxw=1600` — enough for half-width on a retina
 *  1440px screen. Photos used as full-width page heroes keep up to 2400px.
 */

import type { Picture } from "vite-imagetools";

// ── Real Sri Sai content ─────────────────────────────────────────────────────
import storeAccessoriesAisle from "~/assets/images/sri-sai/store-accessories-aisle.jpg?responsive&maxw=1280";
import storefrontPhoto from "~/assets/images/sri-sai/storefront.jpg?responsive&maxw=1600";
import igPersianKitten from "~/assets/images/sri-sai/instagram-persian-kitten.jpg?responsive&maxw=361";
import igSmallHabitat from "~/assets/images/sri-sai/instagram-small-habitat.jpg?responsive&maxw=361";
import coralTankPhoto from "~/assets/images/sri-sai/gallery/coral-branch-tank.jpg?responsive&maxw=1600";
import pottedPlantsPhoto from "~/assets/images/sri-sai/gallery/potted-aquatic-plants.jpg?responsive&maxw=1600";
import skullTankPhoto from "~/assets/images/sri-sai/gallery/skull-ornament-tank.jpg?responsive&maxw=1600";
import puppyConurePhoto from "~/assets/images/sri-sai/gallery/puppy-and-conure.jpg?responsive&maxw=1600";
import conurePortraitPhoto from "~/assets/images/sri-sai/gallery/conure-portrait.jpg?responsive&maxw=1600";
import driftwoodTankPhoto from "~/assets/images/sri-sai/gallery/driftwood-planted-tank.jpg?responsive&maxw=900";
import greyRabbitsPhoto from "~/assets/images/sri-sai/gallery/grey-white-rabbits.jpg?responsive&maxw=1600";
import whiteRabbitsPhoto from "~/assets/images/sri-sai/gallery/white-rabbits.jpg?responsive&maxw=1600";
import lovebirdsPerchPhoto from "~/assets/images/sri-sai/gallery/lovebirds.jpg?responsive&maxw=1600";

// ── Stock: Pets ──────────────────────────────────────────────────────────────
import goldenRetrieverSmile from "~/assets/images/stock/pets/golden-retriever-smile.jpg?responsive";
import goldenRetrieverWindow from "~/assets/images/stock/pets/golden-retriever-window.jpg?responsive";
import dogBedPlants from "~/assets/images/stock/pets/dog-bed-plants.jpg?responsive&maxw=1600";
import persianCatWhite from "~/assets/images/stock/pets/persian-cat-white.jpg?responsive";
import parrotPreening from "~/assets/images/stock/pets/parrot-preening.jpg?responsive";
import whiteRabbit from "~/assets/images/stock/pets/white-rabbit.jpg?responsive";
import lovebirdsOnBranch from "~/assets/images/stock/pets/lovebirds-on-branch.jpg?responsive&maxw=1600";
import leashOnWoodenFloor from "~/assets/images/stock/pets/leash-on-wooden-floor.jpg?responsive&maxw=1600";
import catWindowLight from "~/assets/images/stock/pets/cat-window-light.jpg?responsive&maxw=1600";
import guineaPigPortrait from "~/assets/images/stock/pets/guinea-pig-portrait.jpg?responsive&maxw=1600";

// ── Stock: Pet Spa & Care ────────────────────────────────────────────────────
import spaDogTowel from "~/assets/images/stock/spa/spa-dog-towel.jpg?responsive";
import spaFreshWhiteDog from "~/assets/images/stock/spa/spa-fresh-white-dog.jpg?responsive&maxw=1600";
import groomingTowelComb from "~/assets/images/stock/spa/grooming-towel-comb.jpg?responsive&maxw=1600";
import bathingDogTub from "~/assets/images/stock/spa/bathing-dog-tub.jpg?responsive";
import gentleBrushing from "~/assets/images/stock/spa/gentle-brushing.jpg?responsive";
import towelAfterBath from "~/assets/images/stock/spa/towel-after-bath.jpg?responsive&maxw=1600";

// ── Stock: Aquatics ──────────────────────────────────────────────────────────
import heroAquascapePanorama from "~/assets/images/stock/aquatics/hero-aquascape-panorama.jpg?responsive";
import plantedDetailDark from "~/assets/images/stock/aquatics/planted-detail-dark.jpg?responsive&maxw=1600";
import homePlantedAquarium from "~/assets/images/stock/aquatics/home-planted-aquarium.jpg?responsive";
import lushAquascape from "~/assets/images/stock/aquatics/lush-aquascape.jpg?responsive";
import angelfishPlanted from "~/assets/images/stock/aquatics/angelfish-planted.jpg?responsive";
import rimlessAquascape from "~/assets/images/stock/aquatics/rimless-aquascape.jpg?responsive&maxw=1600";
import neonTetraMacro from "~/assets/images/stock/aquatics/neon-tetra-macro.jpg?responsive&maxw=1600";
import bettaPortrait from "~/assets/images/stock/aquatics/betta-portrait.jpg?responsive&maxw=1600";
import plantedAquariumWithFish from "~/assets/images/stock/aquatics/planted-aquarium-with-fish.jpg?responsive&maxw=1600";
import rimlessPlantedTank from "~/assets/images/stock/aquatics/rimless-planted-tank.jpg?responsive";
import aquaticPlantDetail from "~/assets/images/stock/aquatics/aquatic-plant-detail.jpg?responsive&maxw=1600";
import tetrasOverPlants from "~/assets/images/stock/aquatics/tetras-over-plants.jpg?responsive&maxw=1600";

// ── Stock: Editorial ─────────────────────────────────────────────────────────
import goldenRetrieverCompanion from "~/assets/images/stock/editorial/golden-retriever-companion.jpg?responsive&maxw=1600";
import catAndAquarium from "~/assets/images/stock/editorial/cat-and-aquarium.jpg?responsive&maxw=1600";

export type MediaStatus = "real" | "stock" | "placeholder";

/** Where a real Sri Sai photo came from. */
export interface RealSource {
  provider: string;
  url: string;
}

/** Licence and credit for a stock photo — required on every stock entry. */
export interface StockSource {
  provider: "Unsplash" | "Pexels";
  /** The photo's page on the stock site. */
  url: string;
  /** Photographer's handle on the stock site. */
  photographer: string;
  photographerUrl: string;
  license: "Unsplash License" | "Pexels License";
}

interface MediaBase {
  /** Describes the photo for screen readers. Spa images must not name an animal type. */
  alt: string;
  /** INTERNAL: what the real Sri Sai photograph for this slot should show (never shown to visitors). */
  required: string;
  /** CSS object-position, to keep the subject in frame when cropped. */
  focus?: string;
  /** Short public title for a real photo, e.g. "Inside the store" (gallery tiles). */
  label?: string;
  /** Optional public caption shown under the photo where a layout has room. */
  caption?: string;
  /** Optional public link for a real photo, e.g. the original Instagram post. */
  href?: string;
  /** Public text shown while status is "placeholder", e.g. "Storefront photo coming soon". */
  placeholder?: string;
}

export type MediaAsset =
  | (MediaBase & { status: "real"; picture: Picture; source: RealSource })
  | (MediaBase & { status: "stock"; picture: Picture; source: StockSource })
  | (MediaBase & { status: "placeholder"; picture?: undefined; source?: undefined });

const unsplash = (slug: string, handle: string): StockSource => ({
  provider: "Unsplash",
  url: `https://unsplash.com/photos/${slug}`,
  photographer: `@${handle}`,
  photographerUrl: `https://unsplash.com/@${handle}`,
  license: "Unsplash License",
});

export const media = {
  // ── Real ──────────────────────────────────────────────────────────────────
  storeAisle: {
    picture: storeAccessoriesAisle,
    alt: "Inside Sri Sai Pets & Aquarium: shelves of pet food, leashes, aquarium plants and decorations",
    required: "Store interior — accessories and care aisle",
    status: "real",
    label: "Inside the store",
    href: "https://share.google/dRrzJNvOl8iKyWDAn",
    source: { provider: "Google Business Profile — owner video (Dec 2023)", url: "https://share.google/dRrzJNvOl8iKyWDAn" },
  },
  igKitten: {
    picture: igPersianKitten,
    alt: "A white Persian kitten at Sri Sai Pets & Aquarium",
    required: "Cat or kitten photographed at the store",
    status: "real",
    label: "Persian kitten",
    href: "https://www.instagram.com/_sai_pets_/reel/Ddst3R-Oxoq/",
    focus: "50% 55%",
    source: { provider: "Instagram @_sai_pets_ — reel, 24 Sep 2026", url: "https://www.instagram.com/_sai_pets_/reel/Ddst3R-Oxoq/" },
  },
  igHabitat: {
    picture: igSmallHabitat,
    alt: "A small habitat with sand, shells and driftwood at Sri Sai Pets & Aquarium",
    required: "Small-pet habitat at the store",
    status: "real",
    label: "Small-pet habitat",
    href: "https://www.instagram.com/_sai_pets_/reel/DdnUPWgO6PL/",
    source: { provider: "Instagram @_sai_pets_ — reel, 22 Sep 2026", url: "https://www.instagram.com/_sai_pets_/reel/DdnUPWgO6PL/" },
  },

  // ── Real: the owner's photos, shown in the Gallery grid (PhotoGrid.tsx) ──
  coralTank: {
    picture: coralTankPhoto,
    alt: "A glass aquarium with a coral-style branch, rocks and a yellow plant under purple light",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },
  pottedPlants: {
    picture: pottedPlantsPhoto,
    alt: "Rows of potted aquatic plants growing in a lit tank",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },
  skullTank: {
    picture: skullTankPhoto,
    alt: "An aquarium with a skull ornament, red gravel and a stone-look background",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },
  puppyConure: {
    picture: puppyConurePhoto,
    alt: "A small green conure sitting on the back of a brown and white Shih Tzu puppy",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },
  conurePortrait: {
    picture: conurePortraitPhoto,
    alt: "Close-up of a green-cheeked conure's face and feathers",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },
  driftwoodTank: {
    picture: driftwoodTankPhoto,
    alt: "A tall planted tank with driftwood, moss and red-brown gravel",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },
  greyRabbits: {
    picture: greyRabbitsPhoto,
    alt: "Two grey and white rabbits sitting side by side",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },
  whiteRabbits: {
    picture: whiteRabbitsPhoto,
    alt: "Two white rabbits with fresh green leaves",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },
  lovebirdsPerch: {
    picture: lovebirdsPerchPhoto,
    alt: "Green and orange lovebirds huddled together on a perch",
    required: "Owner's own photo",
    status: "real",
    source: { provider: "Photo supplied by the owner, 25 Dec 2026", url: "Gallery, Our photos" },
  },

  // ── Pets (stock) ──────────────────────────────────────────────────────────
  heroPets: {
    picture: goldenRetrieverSmile,
    alt: "A happy golden retriever looking up at the camera in a warm living room",
    required: "A dog or cat with its family — a Sri Sai customer (with consent) or a store pet",
    status: "stock",
    focus: "50% 40%",
    source: unsplash("a-happy-golden-retriever-dog-looking-at-the-camera-2Ei7V0fOgeI", "o_aragon"),
  },
  dogs: {
    picture: goldenRetrieverWindow,
    alt: "An older golden retriever sitting outside a brick house",
    required: "Dogs or dog-care products at Sri Sai",
    status: "stock",
    focus: "45% 28%",
    source: unsplash("an-older-golden-retriever-sits-outside-a-brick-house-QqNveqsPBPw", "cg_captures"),
  },
  cats: {
    picture: persianCatWhite,
    alt: "A white long-haired cat with green eyes",
    required: "Cats or kittens at Sri Sai",
    status: "stock",
    focus: "50% 40%",
    source: unsplash("macro-photography-of-white-persian-cat-xBXcMup9jv0", "tracymitchellart"),
  },
  catsWindow: {
    picture: catWindowLight,
    alt: "A tabby cat gazing out of a window in soft light",
    required: "A cat at Sri Sai or with a Sri Sai customer",
    status: "stock",
    focus: "55% 35%",
    source: unsplash("brown-tabby-cat-looking-at-the-window-Me0U4RFBsy4", "cole_wyland_24"),
  },
  birds: {
    picture: parrotPreening,
    alt: "A yellow and orange parrot preening its wing feathers",
    required: "Birds at Sri Sai — parrots, lovebirds, pigeons, doves",
    status: "stock",
    focus: "50% 45%",
    source: unsplash("yellow-green-and-blue-bird-F2ZLhpL3KmQ", "ravinrau"),
  },
  birdsLovebirds: {
    picture: lovebirdsOnBranch,
    alt: "Two green lovebirds perched close together on a branch",
    required: "Lovebirds or other birds at Sri Sai",
    status: "stock",
    focus: "45% 55%",
    source: unsplash("two-green-lovebirds-perched-on-a-branch-7yHI7LMUWeE", "evijam"),
  },
  smallPets: {
    picture: whiteRabbit,
    alt: "A small white rabbit sitting in the grass",
    required: "Rabbits or other small pets at Sri Sai",
    status: "stock",
    focus: "50% 45%",
    source: unsplash("white-rabbit-on-green-grass-u_kMWN-BWyU", "smpicturez"),
  },
  smallPetsGuineaPig: {
    picture: guineaPigPortrait,
    alt: "A brown and white guinea pig resting on a soft white blanket",
    required: "Small pets at Sri Sai",
    status: "stock",
    focus: "45% 50%",
    source: unsplash("a-cute-guinea-pig-sitting-on-a-white-blanket-JiWQ3SYFgkQ", "kayl_photo"),
  },
  petCare: {
    picture: dogBedPlants,
    alt: "A dog relaxing on a soft bed beside indoor plants",
    required: "Pet food, beds, leashes and care products at Sri Sai",
    status: "stock",
    source: unsplash("dog-resting-in-grey-dog-bed-s9Tf1eBDFqw", "jamie452"),
  },
  // Source cropped to 5:4 in Phase 7 (its only placement shows a 5:4 / 4:3
  // crop) — the full portrait file cost ~2× the bytes for pixels never shown.
  petAccessories: {
    picture: leashOnWoodenFloor,
    alt: "A red leash coiled on a pale wooden floor",
    required: "Leashes, collars and accessories on Sri Sai's shelves",
    status: "stock",
    focus: "50% 50%",
    source: unsplash("a-red-leash-laying-on-top-of-a-wooden-floor-TDTwMuHPHp4", "pozva"),
  },

  // ── Pet Spa & Care (stock — never shown as Sri Sai sessions) ──────────────
  heroCare: {
    picture: spaDogTowel,
    alt: "A pet wrapped in a soft towel after a bath",
    required: "A pet after grooming or bathing at Sri Sai (with the owner's consent)",
    status: "stock",
    focus: "50% 35%",
    source: unsplash("brown-long-coated-dog-on-blue-towel-ikv10lHZUas", "jamie452"),
  },
  spaFeature: {
    picture: spaFreshWhiteDog,
    alt: "A freshly cleaned pet with a soft coat",
    required: "A freshly groomed or bathed pet at Sri Sai (with the owner's consent)",
    status: "stock",
    focus: "50% 40%",
    source: unsplash("a-small-white-dog-wrapped-in-a-towel-SpAdugxTZVQ", "sandyhuck"),
  },
  grooming: {
    picture: gentleBrushing,
    alt: "A pet wrapped in a blanket having its coat gently brushed",
    required: "Pet grooming at Sri Sai",
    status: "stock",
    focus: "45% 45%",
    source: unsplash("a-woman-holding-a-small-white-dog-under-a-blanket-C1k32M4ii2k", "abject"),
  },
  groomingTowel: {
    picture: groomingTowelComb,
    alt: "A pet in a towel being gently groomed",
    required: "Pet grooming at Sri Sai",
    status: "stock",
    focus: "55% 40%",
    source: unsplash("brown-pomeranian-wearing-pink-towel-ZVdZw2p08y4", "hayffield"),
  },
  bathing: {
    picture: bathingDogTub,
    alt: "A pet sitting in a bathtub, ready for a bath",
    required: "Pet bathing at Sri Sai",
    status: "stock",
    focus: "50% 45%",
    source: unsplash("brown-dachshund-in-white-bathtub-nNB8h2xG3Z0", "zakneilson"),
  },
  bathingTowel: {
    picture: towelAfterBath,
    alt: "A pet resting under a dark towel after a bath",
    required: "Pet bathing at Sri Sai",
    status: "stock",
    focus: "50% 30%",
    source: unsplash("white-and-brown-long-coated-small-dog-on-blue-towel-lhkhh-kdcsw", "thisisnando"),
  },

  // ── Aquatics (stock) ──────────────────────────────────────────────────────
  heroAquatics: {
    picture: heroAquascapePanorama,
    alt: "A wide planted aquarium glowing in a dark room",
    required: "A Sri Sai aquarium — in store or set up for a customer",
    status: "stock",
    focus: "50% 55%",
    source: unsplash("a-lush-green-aquatic-plant-display-with-vibrant-moss-OYdEvz9Lldo", "declansun"),
  },
  aquatics: {
    picture: lushAquascape,
    alt: "A lush underwater landscape of ferns and moss",
    required: "Fish and aquariums at Sri Sai",
    status: "stock",
    focus: "50% 70%",
    source: unsplash("lush-green-aquatic-plant-aquascape-9pyP6eh51Qk", "nightstudio"),
  },
  plantedDetail: {
    picture: plantedDetailDark,
    alt: "Red and green aquatic plants rising through clear water",
    required: "A planted tank from Sri Sai's plantation-tank range",
    status: "stock",
    source: unsplash("a-fish-tank-filled-with-plants-and-water-xtbZ1jnpuEY", "shots"),
  },
  homePlanted: {
    picture: homePlantedAquarium,
    alt: "A small planted aquarium among indoor houseplants",
    required: "Home aquarium from Sri Sai",
    status: "stock",
    focus: "50% 60%",
    source: unsplash("planted-aquarium-with-red-aquatic-plants-KW1H36v7fbs", "shotbykayven"),
  },
  angelfish: {
    picture: angelfishPlanted,
    alt: "An angelfish gliding between tall aquatic plants",
    required: "Fish at Sri Sai",
    status: "stock",
    source: unsplash("a-fish-that-is-swimming-in-some-water-2fFksFZKW7o", "indulachanaka"),
  },
  rimlessAquascape: {
    picture: rimlessAquascape,
    alt: "A rimless planted aquarium with stones and small fish",
    required: "Aquascape or planted tank by Sri Sai",
    status: "stock",
    focus: "50% 30%",
    source: unsplash("a-fish-tank-filled-with-plants-and-rocks--gxn0RkXsG0", "shots"),
  },
  neonTetra: {
    picture: neonTetraMacro,
    alt: "A neon tetra with a glowing blue and red stripe beside a mossy stone",
    required: "Fish at Sri Sai",
    status: "stock",
    focus: "45% 50%",
    source: unsplash("a-small-blue-and-red-fish-in-an-aquarium-hBUQETapTFA", "shots"),
  },
  betta: {
    picture: bettaPortrait,
    alt: "A blue betta fish with flowing fins against a dark background",
    required: "Fish at Sri Sai",
    status: "stock",
    focus: "55% 50%",
    source: unsplash("blue-siamese-fighting-fish-k6BHLfw_jUg", "kyawthutun"),
  },
  plantedWithFish: {
    picture: plantedAquariumWithFish,
    alt: "A planted aquarium with colourful fish swimming through lush plants",
    required: "An aquarium from Sri Sai, at home or at a workspace",
    status: "stock",
    focus: "55% 50%",
    source: unsplash("a-vibrant-aquarium-filled-with-colorful-fish-and-lush-plants-yeTvRuf9fwg", "tifitis"),
  },
  rimlessTank: {
    picture: rimlessPlantedTank,
    alt: "A clean, rimless glass aquarium with bright green plants under a hanging light",
    required: "An aquarium set up or maintained by Sri Sai",
    status: "stock",
    focus: "50% 55%",
    source: unsplash("green-plant-in-clear-glass-fish-tank-_LWxQJFgpyo", "huyphan2602"),
  },
  plantDetail: {
    picture: aquaticPlantDetail,
    alt: "Close-up of an aquatic plant with pink-veined leaves under water",
    required: "Aquarium plants and decorations at Sri Sai",
    status: "stock",
    focus: "50% 55%",
    source: unsplash("a-close-up-of-a-plant-with-leaves-under-water-tEiwLTrMjxY", "gabrielepmattia"),
  },
  tetras: {
    picture: tetrasOverPlants,
    alt: "A small school of red fish swimming above a bed of green aquatic plants",
    required: "Fish or a planted tank at Sri Sai",
    status: "stock",
    focus: "50% 45%",
    source: unsplash("small-fish-swim-among-green-aquatic-plants-in-a-tank-PDPesbrmhTY", "potokvarte"),
  },

  // ── Editorial (stock) ─────────────────────────────────────────────────────
  editorialCompanion: {
    picture: goldenRetrieverCompanion,
    alt: "A woman hugging her golden retriever outdoors in warm light",
    required: "A Sri Sai customer with their pet (with consent)",
    status: "stock",
    focus: "50% 35%",
    source: unsplash("a-woman-kissing-her-dog-on-the-cheek-lx_KwA7hlLU", "nickbrownlow"),
  },
  editorialCatAquarium: {
    picture: catAndAquarium,
    alt: "A calico cat sitting in front of a planted fish tank",
    required: "Pets and aquariums together — at Sri Sai or a customer's home",
    status: "stock",
    focus: "45% 50%",
    source: unsplash("a-calico-cat-sits-in-front-of-a-fish-tank-wozpif0lH9w", "vanburn"),
  },

  // ── Placeholder ───────────────────────────────────────────────────────────
  storeFront: {
    picture: storefrontPhoto,
    alt: "Sri Sai Pets & Aquarium storefront",
    required: "Shopfront photo — so visitors recognise the store when they arrive",
    status: "real",
    // Keeps the name board and entrance in view when a frame trims the sides.
    focus: "42% 50%",
    source: { provider: "Photo supplied by the owner, 27 Dec 2026", url: "Home and Contact, Visit the store" },
  },
} satisfies Record<string, MediaAsset>;

export type MediaId = keyof typeof media;

export function getMedia(id: MediaId): MediaAsset {
  return media[id];
}
