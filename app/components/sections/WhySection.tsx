import { Check } from "lucide-react";
import { useContent } from "~/content";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Reveal } from "~/motion/Reveal";

/**
 * 07 — Why Sri Sai. Only differentiators customers actually describe in their
 * Google reviews, each with a verbatim excerpt and the reviewer's name.
 */
export function WhySection({ number }: { number?: string } = {}) {
  const { home, differentiators } = useContent();
  const c = home.why;

  return (
    <section data-theme="light" aria-labelledby="why-title" className="section-y">
      <div className="container-site">
        <div className="grid-site gap-y-6">
          <div className="col-span-4 md:col-span-7">
            <Eyebrow number={number ?? c.number}>{c.eyebrow}</Eyebrow>
            <h2 id="why-title" className="mt-8 font-display text-h2 text-fg">
              {c.title}
            </h2>
          </div>
          <p className="col-span-4 self-end text-fg-muted md:col-span-4 md:col-start-9">{c.intro}</p>
        </div>

        <ul className="mt-14 border-t border-line md:mt-20">
          {differentiators.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 0.05} y={12} className="grid gap-x-8 gap-y-5 border-b border-line py-8 md:grid-cols-12 md:py-10">
              <span className="eyebrow tabular text-accent md:col-span-1 md:pt-3">{String(i + 1).padStart(2, "0")}</span>
              <div className="md:col-span-5">
                <h3 className="font-display text-h3 text-fg">{d.title}</h3>
                <p className="mt-2 max-w-[40ch] text-fg-muted">{d.detail}</p>
              </div>
              <figure className="md:col-span-6 md:border-l md:border-line md:pl-8">
                <blockquote className="font-display text-xl italic leading-snug text-fg md:text-2xl">
                  <p>“{d.quote}”</p>
                </blockquote>
                <figcaption className="mt-2 text-xs text-fg-muted">— {d.reviewer}, Google review</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-fg">
          <span className="eyebrow text-accent">{c.alsoLabel}</span>
          {c.also.map((a) => (
            <span key={a} className="inline-flex items-center gap-2">
              <Check aria-hidden="true" strokeWidth={1.5} className="size-4 text-accent" />
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
