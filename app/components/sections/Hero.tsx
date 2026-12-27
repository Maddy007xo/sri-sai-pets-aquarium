import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useContent } from "~/content";
import type { MediaId } from "~/content/media";
import type { World } from "~/content/types";
import { cn } from "~/lib/cn";
import { Media } from "~/components/ui/Media";
import { TextReveal } from "~/motion/TextReveal";

/**
 * Hero panel media. V1 uses still photographs. Any panel can later take
 * footage: { kind: "video", src: "/media/pets.mp4", poster: "heroPets" } —
 * the poster is shown on mobile, to reduced-motion users and while loading.
 */
export type PanelMedia = { kind: "image"; id: MediaId } | { kind: "video"; src: string; poster: MediaId };

/** Soft light beams, used only on the aquatic panel. */
const BEAMS = [
  { left: "12%", width: "26%", rotate: "16deg", duration: "13s", delay: "0s", shift: "4%" },
  { left: "56%", width: "18%", rotate: "20deg", duration: "10s", delay: "-4s", shift: "-3%" },
];

/** Warm or soft washes keep each photograph inside the brand palette. */
const WASH: Record<Exclude<World, "aquatics">, string> = {
  pets: "bg-[radial-gradient(120%_80%_at_30%_20%,color-mix(in_srgb,var(--color-amber)_18%,transparent),transparent_60%)]",
  care: "bg-[radial-gradient(120%_80%_at_60%_20%,color-mix(in_srgb,var(--color-cream)_16%,transparent),transparent_60%)]",
};

const DOT: Record<World, string> = { pets: "bg-amber", aquatics: "bg-lumen", care: "bg-sand" };

function Panel({ world, media, priority }: { world: World; media: PanelMedia; priority?: boolean }) {
  const poster = media.kind === "image" ? media.id : media.poster;
  return (
    <div data-panel={world} className="hero-panel relative overflow-hidden">
      <div className="hero-panel-img absolute -inset-2">
        <div className="animate-drift h-full w-full will-change-transform">
          <Media id={poster} sizes="(min-width: 1024px) 34vw, 62vw" priority={priority} eager className="h-full w-full" alt="" />
          {media.kind === "video" ? (
            <video className="absolute inset-0 hidden h-full w-full object-cover motion-safe:lg:block" src={media.src} autoPlay muted loop playsInline preload="none" />
          ) : null}
        </div>
      </div>
      {world === "aquatics" ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-screen">
          {BEAMS.map((b, i) => (
            <span
              key={i}
              className="animate-beam absolute -top-[20%] h-[130%] origin-top blur-2xl"
              style={
                {
                  left: b.left,
                  width: b.width,
                  opacity: 0.25,
                  background: "linear-gradient(to bottom, color-mix(in srgb, var(--color-mist) 50%, transparent), color-mix(in srgb, var(--color-lumen) 10%, transparent) 55%, transparent 85%)",
                  "--beam-rotate": b.rotate,
                  "--beam-duration": b.duration,
                  "--beam-shift": b.shift,
                  animationDelay: b.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      ) : (
        <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", WASH[world])} />
      )}
    </div>
  );
}

/**
 * 01 — Hero. One brand, three connected pillars — Pet Life (warm), Aquatic
 * Life (cool) and Pet Care (soft) — given equal space. Three columns from
 * 1024px; three stacked bands on smaller screens so all are visible at once.
 */
export function Hero({
  pets = { kind: "image", id: "heroPets" },
  aquatics = { kind: "image", id: "heroAquatics" },
  care = { kind: "image", id: "heroCare" },
}: {
  pets?: PanelMedia;
  aquatics?: PanelMedia;
  care?: PanelMedia;
}) {
  const { home } = useContent();
  const copy = home.hero;
  const pillars: { world: World; media: PanelMedia; panel: (typeof copy.panels)[keyof typeof copy.panels] }[] = [
    { world: "pets", media: pets, panel: copy.panels.pets },
    { world: "aquatics", media: aquatics, panel: copy.panels.aquatics },
    { world: "care", media: care, panel: copy.panels.care },
  ];

  return (
    <section data-theme="dark" aria-labelledby="hero-title" className="hero-diptych relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Three equal pillars */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 grid grid-rows-3 lg:grid-cols-3 lg:grid-rows-1">
        {pillars.map((p) => (
          // Any of the three bands can be the largest paint, so all get high priority.
          <Panel key={p.world} world={p.world} media={p.media} priority />
        ))}
      </div>
      {/* Seams between the pillars */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-rows-3 lg:grid-cols-3 lg:grid-rows-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className={cn(i > 0 && "border-t border-canvas/20 lg:border-t-0 lg:border-l")} />
        ))}
      </div>
      {/* Legibility */}
      <div aria-hidden="true" className="overlay-hero absolute inset-0 -z-10 bg-gradient-to-t from-scrim via-scrim/60 to-scrim/25 lg:via-scrim/40 lg:to-scrim/10" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-scrim/60 to-transparent" />

      <div className="container-site flex flex-1 flex-col justify-end pt-28 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pt-32 lg:pb-10">
        <p className="reveal-fade eyebrow flex items-center gap-4 text-sand" style={{ animationDelay: "0.1s" }}>
          <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
          {copy.eyebrow}
        </p>
        <TextReveal
          as="h1"
          id="hero-title"
          onMount
          delay={0.2}
          lines={copy.titleLines}
          className="mt-6 font-display text-hero text-canvas"
          lineClassName={(i) => (i === 1 ? "block italic font-light md:pl-[0.55em]" : "block")}
        />
        <div className="reveal-fade mt-6 flex flex-col gap-4 md:mt-8 md:flex-row md:items-end md:justify-between" style={{ animationDelay: "0.6s" }}>
          <p className="max-w-[50ch] text-lead text-canvas/85">{copy.copy}</p>
          <Link
            to="/contact"
            className="eyebrow group inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-canvas/85 transition-colors hover:text-canvas md:self-auto"
          >
            {copy.secondaryCta}
            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Equal entry points into each pillar. The right padding is Noah's spot. */}
        <nav aria-label="Explore" className="reveal-fade mt-6 grid grid-cols-3 border-t border-canvas/20 pr-12 md:mt-10 lg:pr-16" style={{ animationDelay: "0.8s" }}>
          {pillars.map(({ world, panel }, i) => (
            <Link
              key={panel.path}
              to={panel.path}
              data-cta={world}
              className={cn(
                "group flex min-h-20 flex-col justify-center gap-2 py-4 pr-2 md:min-h-28 md:pr-4",
                i > 0 && "border-l border-canvas/20 pl-3 md:pl-8",
              )}
            >
              <span className="eyebrow flex items-center gap-2 text-[0.625rem] text-canvas/70 md:text-label">
                <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", DOT[world])} />
                <span className="tabular">{panel.number}</span>
                <span className="hidden md:inline">· {panel.label}</span>
              </span>
              <span className="flex items-center gap-2 font-display text-[1.125rem] leading-[1.05] text-canvas sm:text-[1.5rem] md:gap-3 md:text-[2rem]">
                {panel.cta}
                <ArrowRight aria-hidden="true" strokeWidth={1.25} className="hidden size-5 shrink-0 transition-transform duration-[var(--duration-ui)] group-hover:translate-x-1.5 sm:block md:size-6" />
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
