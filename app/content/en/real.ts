import { media, type MediaId } from "../media";
import type { RealPost } from "../types";

/**
 * Real Sri Sai photos, featured in "From our store" (homepage and Gallery).
 *
 * Built from the image registry (content/media.ts): every photo with
 * status "real" and a `label` is included automatically, so a stock image
 * swapped for a real one is promoted here without editing this file.
 * `featuredFirst` only sets the order; the first photo is shown largest.
 */
const featuredFirst: MediaId[] = ["storeFront", "storeAisle", "igKitten", "igHabitat"];

const platformOf = (href?: string): RealPost["platform"] =>
  !href ? undefined : href.includes("instagram.com") ? "Instagram" : href.includes("google") ? "Google" : undefined;

const ids = [...featuredFirst, ...(Object.keys(media) as MediaId[]).filter((id) => !featuredFirst.includes(id))];

export const realPosts: RealPost[] = ids
  .filter((id) => media[id].status === "real" && "label" in media[id] && media[id].label)
  .map((id) => {
    const m = media[id] as { label?: string; href?: string };
    return { media: id, label: m.label!, href: m.href, platform: platformOf(m.href) };
  });
