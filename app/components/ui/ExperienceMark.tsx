import { m } from "motion/react";
import { site } from "~/config/site";
import { cn } from "~/lib/cn";
import { duration, ease, inView } from "~/motion/tokens";

/**
 * The one confirmed figure: years of experience in the pet and aquarium field
 * (config/site.ts → experience). Deliberately a single mark, not a stats row —
 * no other numbers are verified.
 *
 * size="lg": About page. size="md": homepage introduction.
 */
export function ExperienceMark({ size = "md", className }: { size?: "md" | "lg"; className?: string }) {
  const { years, field } = site.experience;
  const lg = size === "lg";
  return (
    <p className={cn("flex items-end gap-5", className)}>
      {/* The parent observes the viewport; the clipped numeral rises inside it. */}
      <m.span className="overflow-hidden pb-[0.06em]" initial="hidden" whileInView="shown" viewport={inView}>
        <m.span
          className={cn(
            "block font-display font-light leading-[0.8] text-fg tabular",
            lg ? "text-[7.5rem] md:text-[10rem] lg:text-[11.5rem]" : "text-[4.5rem] md:text-[6.5rem]",
          )}
          variants={{ hidden: { y: "100%" }, shown: { y: "0%" } }}
          transition={{ duration: duration.reveal, ease: ease.out }}
        >
          {years}
        </m.span>
      </m.span>
      <span className="flex flex-col gap-2 pb-2 md:pb-3">
        <span className="eyebrow text-accent">Years of experience</span>
        <span className={cn("max-w-[18ch] text-fg-muted", lg ? "text-lead" : "text-sm md:text-base")}>in the {field}</span>
      </span>
    </p>
  );
}
