import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/about";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { site } from "~/config/site";
import { useContent } from "~/content";
import { about as aboutContent } from "~/content/en/about";
import type { World } from "~/content/types";
import { cn } from "~/lib/cn";
import { seo } from "~/lib/seo";
import { ReviewCard } from "~/components/cards/ReviewCard";
import { Button } from "~/components/ui/Button";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { ExperienceMark } from "~/components/ui/ExperienceMark";
import { InstagramIcon } from "~/components/ui/BrandIcons";
import { Media } from "~/components/ui/Media";
import { PageHero } from "~/components/sections/PageHero";
import { EnquiryCTA, HighlightGrid } from "~/components/sections/PageSections";
import { Reveal } from "~/motion/Reveal";
import { TextReveal } from "~/motion/TextReveal";

export const handle: RouteHandle = { navTone: "overlay" };

export const meta: Route.MetaFunction = () => seo({ title: aboutContent.meta.title, path: "/about", description: aboutContent.meta.description });

const DOT: Record<World, string> = { pets: "bg-amber", aquatics: "bg-lumen", care: "bg-sand" };
/** Staggered editorial crops for the three pillar images. */
const PILLAR_LAYOUT = [
  { cell: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { cell: "lg:col-span-4 lg:mt-24", aspect: "aspect-[4/5] lg:aspect-[3/4]" },
  { cell: "lg:col-span-4 lg:mt-10", aspect: "aspect-[4/5]" },
];

/**
 * About — the brand story. Built on the one confirmed fact (18 years of
 * experience in the pet and aquarium field) and on what customers say in
 * their reviews. No invented biography, dates, names or numbers.
 */
export default function About() {
  const { about, reviews } = useContent();
  const s = about.story;
  const voice = reviews.find((r) => r.name === "Helohelo") ?? reviews[0];

  return (
    <>
      <PageHero
        eyebrow="About"
        titleLines={[...about.hero.titleLines]}
        intro={about.hero.intro}
        media="storeAisle"
        breadcrumbs={[{ label: "About", path: "/about" }]}
        labelInTitle={false}
      />

      {/* 01 — Experience + story */}
      <section data-theme="light" aria-labelledby="about-story" className="py-20 md:py-28 lg:py-36">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow number="01">{s.eyebrow}</Eyebrow>
              <TextReveal
                id="about-story"
                lines={[...s.titleLines]}
                className="mt-8 font-display text-h2 text-fg"
                lineClassName={(i) => (i === 1 ? "mt-2 block font-light italic text-fg-muted" : "block")}
              />
              <ExperienceMark size="lg" className="mt-12 md:mt-16" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <Reveal>
              <p className="font-display text-2xl leading-snug text-fg md:text-[1.875rem] md:leading-[1.3]">{s.paragraphs[0]}</p>
            </Reveal>
            {s.paragraphs.slice(1).map((p, i) => (
              <Reveal key={p} delay={0.05 * (i + 1)}>
                <p className="mt-8 max-w-[58ch] text-lead text-fg-muted">{p}</p>
              </Reveal>
            ))}

            <Media
              id="editorialCatAquarium"
              sizes="(min-width: 1024px) 45vw, 100vw"
              aspect="aspect-[3/2]"
              className="mt-12"
              reveal
              markStock
            />

            <figure className="mt-14 border-t border-line pt-8">
              <p className="eyebrow flex items-center gap-2 text-fg-muted">
                <InstagramIcon className="size-3.5" /> In our own words
              </p>
              <blockquote className="mt-4 space-y-1 font-display text-2xl font-light italic text-fg">
                {about.inOurWords.map((w) => (
                  <p key={w}>“{w}”</p>
                ))}
              </blockquote>
              <figcaption className="mt-3 text-xs text-fg-muted">— {site.social.instagram.handle} on Instagram</figcaption>
            </figure>
          </div>
        </div>

        {/* Closing statement */}
        <div className="container-site mt-24 md:mt-32">
          <Reveal className="border-t border-line pt-10 md:pt-14">
            <p className="text-balance-safe max-w-[16ch] font-display text-[2.5rem] leading-[1.05] text-fg md:text-[4.5rem] lg:text-[5.5rem]">
              Good care begins <span className="font-light italic">with understanding.</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 02 — Three worlds */}
      <section data-theme="warm" aria-labelledby="about-pillars" className="py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
            <div>
              <Eyebrow number="02">{about.pillars.eyebrow}</Eyebrow>
              <h2 id="about-pillars" className="mt-6 font-display text-h2 text-fg">
                {about.pillars.title}
              </h2>
            </div>
            <p className="max-w-[38ch] text-fg-muted md:text-right">Pets, aquatics and pet care are not separate counters — they come from the same understanding.</p>
          </div>
          <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-6 lg:grid-cols-12 lg:gap-8">
            {about.pillars.items.map((p, i) => (
              <Reveal as="li" key={p.path} delay={i * 0.08} className={PILLAR_LAYOUT[i].cell}>
                <Link to={p.path} className="group block">
                  <Media id={p.media} sizes="(min-width: 768px) 33vw, 100vw" aspect={PILLAR_LAYOUT[i].aspect} zoomOnHover markStock alt="" />
                  <span className="eyebrow mt-5 flex items-center gap-2 text-fg-muted">
                    <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT[p.world])} />
                    0{i + 1}
                  </span>
                  <span className="mt-2 flex items-center justify-between gap-4 font-display text-h3 text-fg">
                    {p.title}
                    <ArrowRight aria-hidden="true" strokeWidth={1.25} className="size-5 shrink-0 text-fg-muted transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                  </span>
                  <span className="mt-1 block font-display text-xl font-light italic text-fg-muted">{p.theme}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 — Approach */}
      <HighlightGrid
        id="about-approach"
        eyebrow={about.approach.eyebrow}
        title={about.approach.title}
        intro="Customers mention the guidance in their Google reviews — before and after they buy."
        items={about.approach.items.map((a) => ({ ...a, source: "Google reviews" }))}
        theme="light"
      />

      {/* Customer voice — the experience, in a customer's own words */}
      <section data-theme="dark" aria-labelledby="about-voice" className="py-20 md:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{about.voice.eyebrow}</Eyebrow>
            <h2 id="about-voice" className="mt-6 max-w-[24ch] font-display text-h3 font-light italic text-fg-muted md:text-[1.875rem]">
              {about.voice.intro}
            </h2>
            <div className="mt-8 flex flex-col items-start gap-2">
              <Button href="/reviews" variant="secondary">
                Read more reviews
              </Button>
              <Button href={site.google.maps} variant="text">
                Rated {site.google.rating} on Google
              </Button>
            </div>
          </div>
          <Reveal className="lg:col-span-8">
            <ReviewCard review={voice} size="feature" />
          </Reveal>
        </div>
      </section>

      <EnquiryCTA id="about-enquiry" eyebrow="Visit us" title="Come and meet us." body="Visit the store, call us, or send an enquiry." whatsapp="general" theme="care" />
    </>
  );
}
