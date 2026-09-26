import { m, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { duration, ease, inView, stagger } from "./tokens";

interface TextRevealProps {
  lines: readonly string[];
  /** Element to render. */
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /**
   * Reveal on page load (hero) instead of on scroll. Uses a CSS animation so
   * the headline paints immediately, without waiting for JavaScript.
   */
  onMount?: boolean;
  delay?: number;
  /** Optional class per line, e.g. to indent or italicise one line. */
  lineClassName?: (index: number) => string | undefined;
  id?: string;
  /** Content rendered inside the heading before the lines (e.g. the page label in a page H1). */
  prefix?: ReactNode;
}

/**
 * Headline lines slide up from behind a mask. The full text is always in the
 * DOM, so screen readers and search engines read it normally.
 * Reduced motion: the CSS rule in app.css and <MotionConfig reducedMotion="user">
 * make the lines appear without sliding.
 */
export function TextReveal({ lines, as = "h2", className, onMount = false, delay = 0, lineClassName, id, prefix }: TextRevealProps) {
  if (onMount) {
    const Static = as;
    return (
      <Static id={id} className={className}>
        {prefix}
        {lines.map((text, i) => (
          <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <span className={`reveal-line ${lineClassName?.(i) ?? "block"}`} style={{ display: "block", animationDelay: `${delay + i * stagger.lines}s` }}>
              {text}
            </span>
            {i < lines.length - 1 ? " " : null}
          </span>
        ))}
      </Static>
    );
  }

  const Tag = m[as];
  const line: Variants = {
    hidden: { y: "105%" },
    shown: (i: number) => ({
      y: "0%",
      transition: { duration: duration.reveal * 1.1, ease: ease.out, delay: delay + i * stagger.lines },
    }),
  };

  // The heading itself is observed (its lines are clipped, so they can't be).
  return (
    <Tag id={id} className={className} initial="hidden" whileInView="shown" viewport={inView}>
      {prefix}
      {lines.map((text, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <m.span className={lineClassName?.(i) ?? "block"} style={{ display: "block" }} variants={line} custom={i}>
            {text}
          </m.span>
          {i < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
