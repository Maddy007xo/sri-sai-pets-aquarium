import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "~/config/site";
import { useContent } from "~/content";
import { cn } from "~/lib/cn";
import { InstagramIcon } from "~/components/ui/BrandIcons";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Media } from "~/components/ui/Media";
import { Reveal } from "~/motion/Reveal";

/**
 * Real moments — only genuine Sri Sai photos (see content/en/real.ts, built
 * from the image registry). Editorial bento: the first photo is shown large,
 * the rest smaller, then the Instagram tile. Used on the homepage and Gallery.
 */
export function RealStrip({ number, intro, theme = "light" }: { number?: string; intro?: string; theme?: "light" | "warm" } = {}) {
  const { home, realPosts } = useContent();
  const c = home.real;
  const rest = realPosts.length - 1;

  return (
    <section data-theme={theme} aria-labelledby="real-title" className="py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow number={number ?? c.number}>{c.eyebrow}</Eyebrow>
            <h2 id="real-title" className="mt-6 font-display text-h2 text-fg">
              {c.title}
            </h2>
            <p className="mt-4 max-w-[52ch] text-fg-muted">{intro ?? c.intro}</p>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-2 sm:gap-3 lg:auto-rows-[18.5rem] lg:grid-cols-4" aria-label="Posts from Sri Sai">
          {realPosts.map((p, i) => {
            const lead = i === 0;
            const tile = (
              <>
                <Media
                  id={p.media}
                  sizes={lead ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                  aspect={cn(lead ? "aspect-[4/3]" : "aspect-[4/5]", "lg:aspect-auto lg:h-full")}
                  zoomOnHover={Boolean(p.href)}
                />
                <span
                  className={cn(
                    "overlay-card [--reach:67%] absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-gradient-to-t from-scrim/85 to-transparent p-3 pt-12 text-canvas sm:p-4",
                    lead ? "items-center" : "flex-col items-start sm:flex-row sm:items-center sm:gap-2",
                  )}
                >
                  <span className={cn(lead ? "font-display text-2xl" : "text-sm")}>{p.label}</span>
                  {p.platform ? (
                    <span className="eyebrow flex items-center gap-1.5 text-[0.625rem] text-canvas/85">
                      {p.platform === "Instagram" ? <InstagramIcon className="size-3" /> : null}
                      {p.platform}
                      <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
                    </span>
                  ) : null}
                </span>
              </>
            );
            return (
              <Reveal as="li" key={p.media} delay={Math.min(i, 3) * 0.06} y={16} className={cn(lead && "col-span-2 lg:row-span-2")}>
                {p.href ? (
                  <Tile href={p.href} platform={p.platform}>
                    {tile}
                  </Tile>
                ) : (
                  <div className="relative h-full overflow-hidden">{tile}</div>
                )}
              </Reveal>
            );
          })}
          <Reveal as="li" delay={0.18} y={16} className={cn(rest % 2 === 0 || rest < 2 ? "col-span-2" : "col-span-2 lg:col-span-1")}>
            <a
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-44 flex-col justify-between gap-6 border border-line bg-bg-raised p-6 transition-colors hover:border-fg md:p-8"
            >
              <InstagramIcon className="size-6 text-accent" />
              <span className="flex flex-wrap items-end justify-between gap-4">
                <span>
                  <span className="block font-display text-h3 leading-tight text-fg">{site.social.instagram.handle}</span>
                  <span className="mt-2 block text-sm text-fg-muted">More pets, fish and tanks on our Instagram.</span>
                </span>
                <span className="eyebrow inline-flex items-center gap-2 text-fg">
                  {c.follow}
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </span>
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

function Tile({ href, platform, children }: { href: string; platform?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group relative block h-full overflow-hidden">
      {children}
      <span className="sr-only"> — opens {platform ?? "the original post"} in a new tab</span>
    </a>
  );
}
