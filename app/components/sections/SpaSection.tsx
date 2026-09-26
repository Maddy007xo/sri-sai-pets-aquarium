import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { useContent } from "~/content";
import { whatsappUrlFor } from "~/lib/whatsapp";
import { Button } from "~/components/ui/Button";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Media } from "~/components/ui/Media";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";
import { Reveal } from "~/motion/Reveal";
import { TextReveal } from "~/motion/TextReveal";

/**
 * 04 — Pet Spa & Grooming. A primary pillar with its own soft "care" theme.
 * Only confirmed services (grooming, bathing). Booking is WhatsApp-first —
 * no online booking in V1. Stock photos are labelled as illustrative so they
 * are never read as Sri Sai sessions.
 */
export function SpaSection({
  number,
  tiles = "whatsapp",
}: {
  number?: string;
  /** "whatsapp": tiles open a booking message (homepage). "pages": tiles lead to the service pages (Pet Spa landing). */
  tiles?: "whatsapp" | "pages";
} = {}) {
  const { home, spaServices } = useContent();
  const c = home.spa;

  return (
    <section data-theme="care" id="pet-spa" aria-labelledby="spa-title" className="section-y overflow-hidden">
      <div className="container-site grid-site gap-y-12">
        <div className="col-span-4 md:col-span-6 lg:col-span-6">
          <Media id="spaFeature" sizes="(min-width: 1440px) 660px, (min-width: 768px) 48vw, 100vw" aspect="aspect-[4/5]" reveal markStock />
        </div>

        <div className="col-span-4 flex flex-col md:col-span-6 lg:col-span-5 lg:col-start-8">
          <Eyebrow number={number ?? c.number}>{c.eyebrow}</Eyebrow>
          <TextReveal
            id="spa-title"
            lines={c.titleLines}
            className="mt-8 font-display text-h1 text-fg"
            lineClassName={(i) => (i === 1 ? "block italic font-light md:pl-[0.6em]" : "block")}
          />
          <Reveal delay={0.1}>
            <p className="mt-8 font-display text-2xl italic text-fg">{c.lead}</p>
            <p className="mt-4 max-w-[46ch] text-lead text-fg-muted">{c.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={whatsappUrlFor("petSpa")} size="lg" icon={<WhatsAppIcon />}>
                {c.primaryCta}
              </Button>
              <Button href={whatsappUrlFor("bathing")} variant="secondary" size="lg">
                {c.secondaryCta}
              </Button>
            </div>
          </Reveal>

          <p className="eyebrow mt-14 text-accent">{c.servicesLabel}</p>
          <ul className="mt-4 grid grid-cols-2 gap-3" aria-label={c.servicesLabel}>
            {spaServices.map((s) => (
              <li key={s.slug}>
                <TileLink to={tiles === "pages" ? `/pet-spa/${s.slug}` : whatsappUrlFor(s.whatsapp)} external={tiles !== "pages"}>
                  <Media id={s.media} sizes="(min-width: 1024px) 260px, 45vw" aspect="aspect-[4/3]" zoomOnHover markStock alt="" />
                  <span className="mt-3 block font-display text-xl leading-tight text-fg">{s.title}</span>
                  <span className="mt-1 block text-sm text-fg-muted">{s.summary}</span>
                  <span className="eyebrow mt-3 inline-flex min-h-9 items-center gap-2 text-fg">
                    {tiles === "pages" ? `About ${s.title}` : s.cta}
                    <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </TileLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function TileLink({ to, external, children }: { to: string; external: boolean; children: ReactNode }) {
  return external ? (
    <a href={to} target="_blank" rel="noopener noreferrer" className="group block">
      {children}
    </a>
  ) : (
    <Link to={to} className="group block">
      {children}
    </Link>
  );
}
