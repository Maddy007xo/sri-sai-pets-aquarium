import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";
import { site } from "~/config/site";
import type { WhatsAppContext } from "~/config/whatsapp";
import type { Category, Highlight, SplitFeature } from "~/content/types";
import { cn } from "~/lib/cn";
import { telUrl } from "~/lib/whatsapp";
import { CategoryCard } from "~/components/cards/CategoryCard";
import { Button } from "~/components/ui/Button";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Media } from "~/components/ui/Media";
import { Reveal } from "~/motion/Reveal";

type Theme = "light" | "warm" | "care" | "dark";

/** Six-up/four-up grid of equal category cards (reuses CategoryCard). */
export function CategoryGrid({
  id,
  eyebrow,
  title,
  items,
  intro,
  theme = "warm",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  items: Category[];
  theme?: Theme;
}) {
  // Five items: two wide feature cards, then three — no orphan in the last row.
  const five = items.length === 5;
  const cols = five ? "lg:grid-cols-6" : items.length === 4 ? "lg:grid-cols-4" : items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";
  return (
    <section data-theme={theme} aria-labelledby={id} className="py-20 md:py-28">
      <div className="container-site">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2 id={id} className={cn("font-display text-h2 text-fg", eyebrow && "mt-6")}>
            {title}
          </h2>
          {intro ? <p className="max-w-[40ch] text-fg-muted md:text-right">{intro}</p> : null}
        </div>
        <ul className={cn("mt-10 grid grid-cols-2 gap-2 sm:gap-3 md:mt-14 lg:gap-4", cols)} aria-label={title}>
          {items.map((c, i) => (
            <Reveal
              as="li"
              key={c.slug}
              delay={(i % 3) * 0.06}
              y={16}
              className={cn(five && (i < 2 ? "lg:col-span-3" : "lg:col-span-2"), five && i === 0 && "col-span-2 lg:col-span-3")}
            >
              <CategoryCard
                category={c}
                sizes={five ? (i === 0 ? "(min-width: 1024px) 50vw, 100vw" : i === 1 ? "(min-width: 1024px) 50vw, 48vw" : "(min-width: 1024px) 33vw, 48vw") : items.length === 4 ? "(min-width: 1024px) 25vw, 48vw" : "(min-width: 1024px) 33vw, 48vw"}
                aspect={five && i === 0 ? "aspect-[4/3] sm:aspect-[16/10]" : five && i === 1 ? "aspect-[3/4] sm:aspect-[4/5] lg:aspect-[16/10]" : undefined}
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Verified highlights as an editorial numbered list: sticky title on the left,
 * hairline rows on the right. Rows with a path link to the relevant page.
 */
export function HighlightGrid({
  id,
  title,
  items,
  eyebrow,
  intro,
  theme = "light",
}: {
  id: string;
  title: string;
  items: Highlight[];
  eyebrow?: string;
  intro?: string;
  theme?: Theme;
}) {
  return (
    <section data-theme={theme} aria-labelledby={id} className="py-20 md:py-28">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <h2 id={id} className={cn("font-display text-h2 text-fg", eyebrow && "mt-6")}>
              {title}
            </h2>
            {intro ? <p className="mt-5 max-w-[36ch] text-fg-muted">{intro}</p> : null}
          </div>
        </div>
        <ol className="border-t border-line lg:col-span-8">
          {items.map((h, i) => {
            const body = (
              <>
                <span className="eyebrow tabular pt-2 text-accent md:pt-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block font-display text-h3 text-fg">{h.title}</span>
                  <span className="mt-2 block max-w-[52ch] text-fg-muted">{h.detail}</span>
                </span>
                {h.path ? (
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="mt-2 size-5 shrink-0 text-fg-muted transition-transform group-hover:translate-x-1 group-hover:text-fg md:mt-3"
                  />
                ) : (
                  <span aria-hidden="true" />
                )}
              </>
            );
            const row = "grid grid-cols-[2.5rem_1fr_1.25rem] gap-x-4 py-7 md:grid-cols-[4rem_1fr_1.5rem] md:py-9";
            return (
              <Reveal as="li" key={h.title} delay={i * 0.05} y={12} className="border-b border-line">
                {h.path ? (
                  <Link to={h.path} className={cn("group", row)}>
                    {body}
                  </Link>
                ) : (
                  <div className={row}>{body}</div>
                )}
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Image + editorial text, optionally with a verbatim review excerpt. */
export function EditorialSplit({ id, feature, theme = "warm", reverse }: { id: string; feature: SplitFeature; theme?: Theme; reverse?: boolean }) {
  return (
    <section data-theme={theme} aria-labelledby={id} className="py-20 md:py-28">
      <div className="container-site grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className={cn(reverse && "md:order-2")}>
          <Media id={feature.media} sizes="(min-width: 768px) 50vw, 100vw" aspect="aspect-[4/3] md:aspect-[5/4]" reveal />
        </div>
        <div>
          <Eyebrow>{feature.eyebrow}</Eyebrow>
          <h2 id={id} className="mt-6 font-display text-h2 text-fg">
            {feature.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-lead text-fg-muted">{feature.body}</p>
          {feature.quote ? (
            <figure className="mt-8 border-l-2 border-accent pl-5">
              <blockquote className="font-display text-xl italic leading-snug text-fg">
                <p>“{feature.quote.text}”</p>
              </blockquote>
              <figcaption className="mt-2 text-xs text-fg-muted">— {feature.quote.reviewer}, Google review</figcaption>
            </figure>
          ) : null}
          {feature.cta ? (
            <div className="mt-8">
              <Button href={feature.cta.path} variant="text">
                {feature.cta.label}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * Closing enquiry band. Primary action goes to the enquiry form; the store
 * phone is shown as a call link. WhatsApp only appears via the form until the
 * number is confirmed (see config/site.ts).
 */
export function EnquiryCTA({
  id,
  title,
  body,
  cta = "Send an Enquiry",
  service,
  whatsapp,
  eyebrow = "Next step",
  theme = "dark",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  body: string;
  cta?: string;
  /** Pre-selects the enquiry form's "Interested in" field. */
  service?: string;
  whatsapp?: WhatsAppContext;
  theme?: Theme;
}) {
  const tel = telUrl();
  const href = service ? `/contact?service=${encodeURIComponent(service)}#enquiry` : "/contact#enquiry";
  return (
    <section data-theme={theme} aria-labelledby={id} data-whatsapp-context={whatsapp} className="relative overflow-hidden py-20 md:py-28">
      <div className="container-site">
        <Reveal className="flex flex-col gap-10 border-t border-line pt-10 md:pt-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id={id} className="mt-6 max-w-[18ch] font-display text-h1 text-fg">
              {title}
            </h2>
            <p className="mt-5 max-w-[48ch] text-lead text-fg-muted">{body}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-muted">
              <span className="flex items-start gap-3">
                <MapPin aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{site.address.lines.join(", ")}</span>
              </span>
              <a href={site.google.directions} target="_blank" rel="noopener noreferrer" className="link-underline text-fg">
                Get directions<span className="sr-only"> (opens Google Maps)</span>
              </a>
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button href={href} size="lg">
            {cta}
          </Button>
          {tel ? (
            <Button href={tel} variant="secondary" size="lg" icon={<Phone strokeWidth={1.5} className="size-4" />}>
              Call Sri Sai
            </Button>
          ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Small list of links to related pages. */
export function RelatedLinks({ id, title, items, theme = "light" }: { id: string; title: string; items: { label: string; path: string; summary: string }[]; theme?: Theme }) {
  if (!items.length) return null;
  return (
    <section data-theme={theme} aria-labelledby={id} className="py-16 md:py-20">
      <div className="container-site">
        <h2 id={id} className="eyebrow text-accent">
          {title}
        </h2>
        <ul className={cn("mt-6 grid border-t border-line", items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
          {items.map((r, i) => (
            <li key={r.path} className={cn("border-b border-line md:border-b-0", i > 0 && "md:border-l md:pl-8")}>
              <Link to={r.path} className="group flex min-h-24 flex-col justify-center gap-1 py-5 md:pr-8">
                <span className="flex items-center justify-between gap-4 font-display text-h3 text-fg">
                  {r.label}
                  <ArrowRight aria-hidden="true" strokeWidth={1.25} className="size-5 shrink-0 text-fg-muted transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                </span>
                <span className="text-sm text-fg-muted">{r.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
