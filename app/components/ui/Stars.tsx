import { useId } from "react";
import { cn } from "~/lib/cn";

/** lucide-react "star" (24×24), drawn once and reused. */
const STAR =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";
/** 24-unit stars with a 3-unit gap (2px at the 16px display height). */
const STEP = 27;

/**
 * Star rating exactly as shown on Google. `value` may be fractional
 * (e.g. 4.3 for the overall rating); the last star is partially filled.
 * One SVG per rating (the star shape is defined once and reused), so a page
 * of reviews stays light — it used to be two full icons per star.
 */
export function Stars({ value, label, className }: { value: number; label: string; className?: string }) {
  const id = useId().replace(/:/g, "");
  const stars = [0, 1, 2, 3, 4];
  const stroke = { stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <span role="img" aria-label={label} className={cn("inline-flex items-center", className)}>
      <svg viewBox={`0 0 ${STEP * 4 + 24} 24`} className="h-4 w-[5.5rem]" aria-hidden="true" focusable="false">
        <defs>
          <path id={`${id}-s`} d={STAR} />
          <clipPath id={`${id}-c`}>
            {stars.map((i) => {
              const fill = Math.max(0, Math.min(1, value - i));
              return fill > 0 ? <rect key={i} x={i * STEP} y="0" width={24 * fill} height="24" /> : null;
            })}
          </clipPath>
        </defs>
        <g fill="none" opacity="0.35" {...stroke}>
          {stars.map((i) => (
            <use key={i} href={`#${id}-s`} x={i * STEP} />
          ))}
        </g>
        <g fill="currentColor" clipPath={`url(#${id}-c)`} {...stroke}>
          {stars.map((i) => (
            <use key={i} href={`#${id}-s`} x={i * STEP} />
          ))}
        </g>
      </svg>
    </span>
  );
}
