import type { Review } from "~/content/types";
import { useContent } from "~/content";
import { cn } from "~/lib/cn";
import { Stars } from "~/components/ui/Stars";

/** A genuine Google review, verbatim, with the reviewer's own star rating. */
export function ReviewCard({ review, size = "default" }: { review: Review; size?: "default" | "feature" }) {
  const { ui } = useContent();
  const feature = size === "feature";
  return (
    <figure className={cn("flex h-full flex-col justify-between gap-8 border-t border-line pt-6", feature && "gap-10 pt-10 md:pt-14")}>
      <div>
        <Stars value={review.rating} label={ui.ratedOnGoogle(review.rating)} className="text-amber" />
        <blockquote
          className={cn(
            "mt-5 font-display leading-snug text-fg",
            feature ? "max-w-[34ch] text-[1.75rem] md:mt-8 md:text-[2.75rem] md:leading-[1.15] lg:text-[3.25rem]" : "text-[1.375rem] md:text-[1.5rem]",
          )}
        >
          <p>“{review.text}”</p>
        </blockquote>
      </div>
      <figcaption className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-fg">{review.name}</span>
        <span className="eyebrow text-[0.625rem] text-fg-muted">
          {ui.googleReview} · {review.topics.join(" · ")}
        </span>
      </figcaption>
    </figure>
  );
}
