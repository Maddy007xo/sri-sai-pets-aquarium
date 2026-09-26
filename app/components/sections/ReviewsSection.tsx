import { site } from "~/config/site";
import { useContent } from "~/content";
import { ReviewCard } from "~/components/cards/ReviewCard";
import { Button } from "~/components/ui/Button";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Stars } from "~/components/ui/Stars";
import { Reveal } from "~/motion/Reveal";
import { TextReveal } from "~/motion/TextReveal";

const monthYear = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

/**
 * 04 — Customer Voices. Genuine Google reviews covering the whole business —
 * pets, birds, fish, aquariums, guidance — with the real overall rating.
 */
export function ReviewsSection({ limit = 6, number, featured }: { limit?: number; number?: string; featured?: boolean }) {
  const { home, reviews } = useContent();
  const c = home.voices;
  const g = site.google;
  const shown = reviews.slice(0, limit);
  const [lead, ...rest] = shown;

  return (
    <section data-theme="dark" aria-labelledby="voices-title" className="section-y">
      <div className="container-site">
        <div className="grid-site items-end gap-y-10">
          <div className="col-span-4 md:col-span-8">
            <Eyebrow number={number ?? c.number}>{c.eyebrow}</Eyebrow>
            <TextReveal
              id="voices-title"
              lines={c.titleLines}
              className="mt-8 font-display text-h2 text-fg"
              lineClassName={(i) => (i === 1 ? "block italic font-light" : "block")}
            />
            <p className="mt-6 max-w-[48ch] text-lead text-fg-muted">{c.intro}</p>
          </div>
          <Reveal className="col-span-4 md:col-span-4" delay={0.1}>
            <div className="flex items-end gap-4">
              <span className="font-display text-[4.5rem] leading-none text-fg tabular">{g.rating.toFixed(1)}</span>
              <div className="pb-2">
                <Stars value={g.rating} label={`${g.rating} out of 5 on Google`} className="text-amber" />
                <p className="mt-2 text-sm text-fg-muted">
                  {g.reviewCount} Google reviews · as of {monthYear(g.asOf)}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {featured && lead ? (
          <>
            {/* Reviews page: one review set large, the rest in an editorial column flow. */}
            <Reveal className="mt-14 md:mt-20">
              <ReviewCard review={lead} size="feature" />
            </Reveal>
            <ul className="mt-16 gap-x-10 md:columns-2 lg:columns-3">
              {rest.map((r) => (
                <li key={r.name} className="mb-12 break-inside-avoid">
                  <ReviewCard review={r} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <ul className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((r) => (
              <li key={r.name}>
                <ReviewCard review={r} />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[60ch] text-xs text-fg-muted">{c.sourceNote}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={g.maps}>{c.viewAll}</Button>
            <Button href={g.writeReview} variant="text">
              {c.write}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
