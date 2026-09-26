import { HeartHandshake, Truck, Waves, Wrench } from "lucide-react";
import { useContent } from "~/content";
import { CategoryCard } from "~/components/cards/CategoryCard";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Reveal } from "~/motion/Reveal";
import { TextReveal } from "~/motion/TextReveal";

const SERVICE_ICONS = [Truck, Waves, Wrench, HeartHandshake];

/**
 * 02 — Explore our world. Six equal categories straight after the hero, so
 * every visitor — dog, cat, bird, small-pet or fish lover — finds their way in
 * within the first scroll. Two columns even on phones.
 */
export function ExploreSection() {
  const { home, categories, services } = useContent();
  const c = home.explore;

  return (
    <section data-theme="warm" aria-labelledby="explore-title" className="py-20 md:py-32 lg:py-40">
      <div className="container-site">
        <div className="grid-site items-end gap-y-8">
          <div className="col-span-4 md:col-span-7">
            <Eyebrow number={c.number}>{c.eyebrow}</Eyebrow>
            <TextReveal
              id="explore-title"
              lines={c.titleLines}
              className="mt-8 font-display text-h1 text-fg"
              lineClassName={(i) => (i === 1 ? "block italic font-light md:pl-[0.8em]" : "block")}
            />
          </div>
          <Reveal className="col-span-4 md:col-span-5 lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="text-lead text-fg-muted">{c.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-2 sm:gap-3 md:mt-16 lg:grid-cols-3 lg:gap-4" aria-label="Categories">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <CategoryCard category={cat} sizes="(min-width: 1440px) 440px, (min-width: 1024px) 31vw, 48vw" />
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-8 border-t border-line pt-8 md:mt-20 lg:grid-cols-[12rem_1fr]">
          <p className="eyebrow text-accent">{c.servicesLabel}</p>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <li key={s.title} className="flex gap-4">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-display text-xl leading-tight text-fg">{s.title}</p>
                    <p className="mt-1 text-sm text-fg-muted">{s.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
