import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/services";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { useContent } from "~/content";
import { detailPages } from "~/content/en/pages";
import type { World } from "~/content/types";
import { pageSeo } from "~/content/en/seo";
import { seo } from "~/lib/seo";
import { cn } from "~/lib/cn";
import { PageHero } from "~/components/sections/PageHero";
import { EnquiryCTA } from "~/components/sections/PageSections";

export const handle: RouteHandle = { navTone: "overlay" };

export const meta: Route.MetaFunction = () => seo({ ...pageSeo.services, path: "/services" });

const PILLARS: { world: World; title: string; path: string; theme: "warm" | "light" | "care"; dot: string }[] = [
  { world: "pets", title: "Pets", path: "/pets", theme: "warm", dot: "bg-clay" },
  { world: "aquatics", title: "Aquatics", path: "/aquatics", theme: "light", dot: "bg-[var(--color-current)]" },
  { world: "care", title: "Pet Spa & Care", path: "/pet-spa", theme: "care", dot: "bg-bronze" },
];

/**
 * Services — everything Sri Sai verifiably offers, organised by pillar.
 * Built from the page and service content, so nothing new is claimed here.
 */
export default function Services() {
  const { services } = useContent();
  // Shared services that belong under Care (guidance) or across pillars (delivery).
  const extras: Record<World, { title: string; summary: string; path?: string }[]> = {
    pets: [],
    aquatics: [],
    care: services
      .filter((s) => s.title === "Guidance & aftercare" || s.title === "Home delivery")
      .map((s) => ({ title: s.title, summary: s.detail })),
  };

  return (
    <>
      <PageHero
        eyebrow="Services"
        titleLines={["Pets, aquatics", "and care."]}
        intro="Everything Sri Sai offers, in one place — organised around our three pillars."
        media="heroAquatics"
        breadcrumbs={[{ label: "Services", path: "/services" }]}
      />

      {PILLARS.map((p, pi) => {
        const items = [
          ...detailPages.filter((d) => d.world === p.world).map((d) => ({ title: d.title, summary: d.cardSummary, path: d.path })),
          ...extras[p.world],
        ];
        return (
          <section key={p.world} data-theme={p.theme} aria-labelledby={`services-${p.world}`} className="py-16 md:py-24">
            <div className="container-site grid gap-10 lg:grid-cols-[18rem_1fr]">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <p className="eyebrow flex items-center gap-3 text-accent">
                  <span aria-hidden="true" className={cn("size-1.5 rounded-full", p.dot)} />0{pi + 1}
                </p>
                <h2 id={`services-${p.world}`} className="mt-4 font-display text-h2 text-fg">
                  {p.title}
                </h2>
                <Link to={p.path} className="eyebrow mt-6 inline-flex min-h-11 items-center gap-2 text-fg">
                  Explore {p.title} <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
                </Link>
              </div>
              <ul className="grid border-t border-line sm:grid-cols-2">
                {items.map((it) => (
                  <li key={it.title} className="border-b border-line sm:odd:pr-8 sm:even:border-l sm:even:pl-8">
                    {it.path ? (
                      <Link to={it.path} className="group flex min-h-24 flex-col justify-center gap-1 py-5">
                        <span className="flex items-center justify-between gap-4 font-display text-2xl text-fg">
                          {it.title}
                          <ArrowRight aria-hidden="true" strokeWidth={1.25} className="size-4 shrink-0 text-fg-muted transition-transform group-hover:translate-x-1" />
                        </span>
                        <span className="text-sm text-fg-muted">{it.summary}</span>
                      </Link>
                    ) : (
                      <div className="flex min-h-24 flex-col justify-center gap-1 py-5">
                        <span className="font-display text-2xl text-fg">{it.title}</span>
                        <span className="text-sm text-fg-muted">{it.summary}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <EnquiryCTA id="services-enquiry" title="Not sure where to start?" body="Tell us what you're looking for and we'll point you in the right direction." whatsapp="general" />
    </>
  );
}
