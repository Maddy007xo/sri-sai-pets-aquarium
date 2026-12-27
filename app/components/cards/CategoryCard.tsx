import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Category } from "~/content/types";
import { useContent } from "~/content";
import { cn } from "~/lib/cn";
import { Media } from "~/components/ui/Media";

/**
 * One of the six equal entry points into the business. The small coloured dot
 * tells the two worlds apart: warm amber for Pets, aquatic teal for Aquatics.
 */
export function CategoryCard({ category, sizes, aspect = "aspect-[3/4] sm:aspect-[4/5]" }: { category: Category; sizes: string; aspect?: string }) {
  const { ui } = useContent();
  return (
    <Link to={category.path} className="group relative block overflow-hidden bg-scrim text-canvas" data-world={category.world}>
      <Media id={category.media} sizes={sizes} aspect={aspect} zoomOnHover alt="" />
      <div aria-hidden="true" className="overlay-card absolute inset-0 bg-gradient-to-t from-scrim/90 via-scrim/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 sm:gap-3 sm:p-6 md:p-8">
        <span className="eyebrow flex items-center gap-2 text-canvas/75">
          <span aria-hidden="true" className={cn("size-1.5 rounded-full", category.world === "pets" ? "bg-amber" : category.world === "care" ? "bg-sand" : "bg-lumen")} />
          <span className="tabular">{category.number}</span>
          <span className="hidden sm:inline">· {ui.worlds[category.world]}</span>
        </span>
        <h3 className="font-display text-[1.375rem] leading-[1.05] text-canvas sm:text-h3">{category.title}</h3>
        <p className="hidden max-w-[34ch] text-sm leading-relaxed text-canvas/80 sm:block">{category.summary}</p>
        <span className="eyebrow mt-1 hidden items-center gap-2 text-canvas transition-[opacity,transform] duration-[var(--duration-ui)] ease-[var(--ease-out-expo)] sm:inline-flex [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          {ui.explore}
          <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </span>
      </div>
    </Link>
  );
}
