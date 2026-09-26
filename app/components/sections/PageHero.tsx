import type { ReactNode } from "react";
import type { MediaId } from "~/content/media";
import type { World } from "~/content/types";
import { cn } from "~/lib/cn";
import { Breadcrumbs, type Crumb } from "~/components/layout/Breadcrumbs";
import { Media } from "~/components/ui/Media";
import { TextReveal } from "~/motion/TextReveal";

const DOT: Record<World, string> = { pets: "bg-amber", aquatics: "bg-lumen", care: "bg-sand" };

interface PageHeroProps {
  eyebrow: string;
  titleLines: readonly string[];
  intro?: string;
  media?: MediaId;
  /** Label the photo as illustrative while it is stock. */
  markStock?: boolean;
  world?: World;
  breadcrumbs: Crumb[];
  /** Optional CTA row. */
  children?: ReactNode;
  /**
   * Put the eyebrow label inside the H1. Defaults to true unless the title
   * lines already start with it; it then stays a label above the heading.
   */
  labelInTitle?: boolean;
}

/**
 * Hero for every inner page. Same dark, editorial language as the homepage
 * hero (photograph + scrim + serif headline), shorter so content starts sooner.
 * Routes using it set `handle.navTone = "overlay"`.
 */
export function PageHero({ eyebrow, titleLines, intro, media, markStock, world, breadcrumbs, children, labelInTitle: labelOption }: PageHeroProps) {
  // By default the label opens the H1 — unless the title lines already start
  // with it ("Pet grooming." under "Pet Grooming"), which would only repeat it.
  const labelInTitle = labelOption ?? !titleLines.join(" ").toLowerCase().startsWith(eyebrow.split(" ")[0].toLowerCase());
  return (
    <section data-theme="dark" aria-labelledby="page-title" className="relative isolate flex min-h-[64svh] flex-col overflow-hidden md:min-h-[72svh]">
      {media ? (
        <div className="absolute inset-0 -z-20">
          <div className="animate-drift h-full w-full">
            {/* Below 1024px the photo sits under a strong scrim, so ~0.8× density is visually lossless (Phase 7). */}
            <Media id={media} sizes="(min-width: 1024px) 100vw, 75vw" priority className="h-full w-full" alt="" markStock={markStock} />
          </div>
        </div>
      ) : null}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-abyss via-abyss/65 to-abyss/35" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-abyss/60 to-transparent" />

      <div className="container-site flex flex-1 flex-col justify-end pt-32 pb-12 md:pb-16">
        <Breadcrumbs items={breadcrumbs} />
        {!labelInTitle ? (
          <p className="reveal-fade eyebrow mt-8 flex items-center gap-3 text-sand" style={{ animationDelay: "0.1s" }}>
            {world ? <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT[world])} /> : null}
            {eyebrow}
          </p>
        ) : null}
        {/*
          The page label (e.g. "Fish") opens the H1, so the heading names the
          page for search engines and screen readers; the creative lines follow.
        */}
        <TextReveal
          as="h1"
          id="page-title"
          onMount
          delay={0.15}
          lines={titleLines}
          prefix={
            labelInTitle ? (
              <span className="reveal-fade eyebrow mb-5 flex items-center gap-3 text-sand" style={{ animationDelay: "0.1s" }}>
                {world ? <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT[world])} /> : null}
                {eyebrow}
                <span className="sr-only">: </span>
              </span>
            ) : undefined
          }
          className={cn("font-display text-h1 text-canvas", labelInTitle ? "mt-8" : "mt-5")}
          lineClassName={(i) => (i === 1 ? "block italic font-light md:pl-[0.5em]" : "block")}
        />
        {intro ? (
          <p className="reveal-fade mt-6 max-w-[52ch] text-lead text-canvas/85" style={{ animationDelay: "0.5s" }}>
            {intro}
          </p>
        ) : null}
        {children ? (
          <div className="reveal-fade mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ animationDelay: "0.7s" }}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
