import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/gallery";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { useContent } from "~/content";
import type { MediaId } from "~/content/media";
import { getMedia } from "~/content/media";
import type { World } from "~/content/types";
import { cn } from "~/lib/cn";
import { pageSeo } from "~/content/en/seo";
import { seo } from "~/lib/seo";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Media } from "~/components/ui/Media";
import { PageHero } from "~/components/sections/PageHero";
import { EnquiryCTA } from "~/components/sections/PageSections";
import { PhotoGrid } from "~/components/sections/PhotoGrid";
import { RealStrip } from "~/components/sections/RealStrip";
import { Reveal } from "~/motion/Reveal";

export const handle: RouteHandle = { navTone: "overlay" };

export const meta: Route.MetaFunction = () => seo({ ...pageSeo.gallery, path: "/gallery" });

/** Illustrative photography, grouped by pillar. Never presented as Sri Sai's own. */
const ILLUSTRATIVE: { title: string; world: World; path: string; ids: MediaId[] }[] = [
  { title: "Pets", world: "pets", path: "/pets", ids: ["editorialCompanion", "catsWindow", "birdsLovebirds", "smallPetsGuineaPig"] },
  { title: "Aquatics", world: "aquatics", path: "/aquatics", ids: ["plantedWithFish", "neonTetra", "betta", "tetras"] },
  { title: "Pet Spa & Care", world: "care", path: "/pet-spa", ids: ["spaFeature", "grooming", "bathingTowel", "groomingTowel"] },
];

const DOT: Record<World, string> = { pets: "bg-amber", aquatics: "bg-lumen", care: "bg-sand" };

/**
 * Bento cell placement for four images: one large, one tall, two small.
 * Mobile: large full width, two halves, then one full width.
 */
const CELL = [
  "col-span-2 lg:col-span-2 lg:row-span-2",
  "lg:row-span-2",
  "",
  "col-span-2 lg:col-span-1",
];
const CELL_ASPECT = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[16/9]"].map((a) => `${a} lg:aspect-auto lg:h-full`);

/**
 * Gallery — real Sri Sai content first (clearly labelled with its source),
 * then illustrative photography that is explicitly marked as such.
 */
export default function Gallery() {
  const { home } = useContent();
  // Illustrative groups only show images that are still stock; a photo made
  // "real" in the registry moves up into "From our store" instead.
  const groups = ILLUSTRATIVE.map((g) => ({ ...g, ids: g.ids.filter((id) => getMedia(id).status === "stock") })).filter((g) => g.ids.length);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        titleLines={["Life at", "Sri Sai."]}
        intro="Real moments from the store, shared on our Instagram and Google profile."
        media="storeAisle"
        breadcrumbs={[{ label: "Gallery", path: "/gallery" }]}
      />

      {/* 01 — The owner's own photos, with a larger view */}
      <PhotoGrid number="01" />

      {/* 02 — Real content (grows automatically as real photos are added) */}
      <RealStrip number="02" theme="warm" intro={`${home.real.intro} Each photo links to the original post.`} />

      {/* 03 — Illustrative, one bento per pillar */}
      <section data-theme="light" aria-labelledby="gallery-illustrative" className="py-20 md:py-28">
        <div className="container-site">
          <Eyebrow number="03">Illustrative imagery</Eyebrow>
          <h2 id="gallery-illustrative" className="mt-6 font-display text-h2 text-fg">
            A glimpse of the world we love.
          </h2>
          <p className="mt-4 max-w-[60ch] text-fg-muted">
            Representative photographs of the world we work in. They are illustrative only — not Sri Sai's own pets, customers or work. Our own photos are shown above.
          </p>

          {groups.map((group) => (
            <div key={group.title} className="mt-16 grid gap-6 border-t border-line pt-8 lg:grid-cols-12 lg:gap-10">
              <div className="flex items-start justify-between gap-4 lg:col-span-3 lg:flex-col lg:justify-start">
                <h3 className="flex items-center gap-3 font-display text-h3 text-fg">
                  <span aria-hidden="true" className={cn("size-2 rounded-full", DOT[group.world])} />
                  {group.title}
                </h3>
                <Link to={group.path} className="eyebrow group inline-flex min-h-11 items-center gap-2 text-fg lg:mt-4">
                  Explore {group.title}
                  <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:col-span-9 lg:h-[34rem] lg:grid-cols-4 lg:grid-rows-2" aria-label={`${group.title} — illustrative`}>
                {group.ids.map((id, i) => (
                  <Reveal as="li" key={id} delay={i * 0.05} y={12} className={cn(CELL[i], "lg:h-full")}>
                    <figure className="h-full">
                      <Media id={id} sizes={i === 0 ? "(min-width: 1024px) 36vw, 100vw" : i === 3 ? "(min-width: 1024px) 18vw, 100vw" : "(min-width: 1024px) 18vw, 50vw"} aspect={CELL_ASPECT[i]} markStock />
                      <figcaption className="sr-only">{getMedia(id).alt}</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <EnquiryCTA id="gallery-enquiry" title="Come and see for yourself." body="Visit the store, or send us an enquiry before you come." whatsapp="general" />
    </>
  );
}
