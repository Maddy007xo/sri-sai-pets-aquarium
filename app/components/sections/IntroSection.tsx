import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useContent } from "~/content";
import type { World } from "~/content/types";
import { cn } from "~/lib/cn";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { ExperienceMark } from "~/components/ui/ExperienceMark";
import { Reveal } from "~/motion/Reveal";
import { TextReveal } from "~/motion/TextReveal";

const DOT: Record<World, string> = { pets: "bg-clay", aquatics: "bg-[var(--color-current)]", care: "bg-bronze" };

/**
 * 02 — Brand introduction. One short statement and the three pillars, so the
 * whole business (Pets + Aquatics + Care) is clear by the second screen.
 */
export function IntroSection({ number }: { number?: string } = {}) {
  const { home } = useContent();
  const c = home.intro;

  return (
    <section data-theme="light" aria-labelledby="intro-title" className="py-20 md:py-28 lg:py-32">
      <div className="container-site">
        <Eyebrow number={number ?? c.number}>{c.eyebrow}</Eyebrow>
        <TextReveal
          id="intro-title"
          lines={c.statement}
          className="mt-8 font-display text-h2 text-fg"
          lineClassName={(i) => (i === 1 ? "block italic font-light md:pl-[0.8em]" : "block")}
        />
        <div className="mt-10 grid gap-5 border-t border-line pt-8 md:mt-16 md:grid-cols-12 md:items-end md:gap-10 md:pt-12">
          <ExperienceMark className="md:col-span-5" />
          <Reveal className="md:col-span-7 md:pb-3" delay={0.1}>
            {/* The mark already reads "18 years of experience"; the heading completes the line. */}
            <h3 className="font-display text-h3 text-fg">
              <span className="sr-only">{c.experience.title[0]} </span>
              <span className="font-light italic">{c.experience.title[1]}</span>
            </h3>
            <p className="mt-3 max-w-[56ch] text-fg-muted">
              {c.experience.body}{" "}
              <Link to="/about" className="link-underline whitespace-nowrap text-fg">
                {c.experience.link}
              </Link>
            </p>
          </Reveal>
        </div>
        <ul className="mt-10 grid border-t border-line md:mt-14 md:grid-cols-3" aria-label="What we do">
          {c.pillars.map((p, i) => (
            <Reveal as="li" key={p.path} delay={i * 0.06} className={cn("border-b border-line md:border-b-0", i > 0 && "md:border-l md:pl-8")}>
              <Link to={p.path} className="group flex min-h-24 flex-col gap-2 py-6 md:pr-8">
                <span className="eyebrow flex items-center gap-2 text-fg-muted">
                  <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT[p.world as World])} />
                  0{i + 1}
                </span>
                <span className="flex items-center justify-between gap-4 font-display text-h3 text-fg">
                  {p.title}
                  <ArrowRight aria-hidden="true" strokeWidth={1.25} className="size-5 shrink-0 text-fg-muted transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                </span>
                <span className="font-display text-lg font-light italic leading-snug text-fg">{p.theme}</span>
                <span className="hidden max-w-[40ch] text-sm text-fg-muted sm:block">{p.detail}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
