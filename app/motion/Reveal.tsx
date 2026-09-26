import { m } from "motion/react";
import type { ReactNode } from "react";
import { duration, ease, inView } from "./tokens";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}

/**
 * Fades and lifts content into place when it scrolls into view.
 * Reduced motion: the root <MotionConfig reducedMotion="user"> removes the
 * movement and leaves only a short fade.
 */
export function Reveal({ children, delay = 0, y = 24, className, as = "div" }: RevealProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: duration.reveal, ease: ease.out, delay }}
    >
      {children}
    </Tag>
  );
}
