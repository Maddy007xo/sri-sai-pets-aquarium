import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface MagneticProps {
  children: ReactNode;
  /** Fraction of pointer offset applied (0–1). */
  strength?: number;
  /** Maximum travel in px. */
  max?: number;
  className?: string;
}

/**
 * Subtle magnetic pull toward the pointer. Mouse/trackpad only; disabled on
 * touch devices and for reduced-motion users. Use on 2–3 primary CTAs at most.
 */
export function Magnetic({ children, strength = 0.25, max = 10, className }: MagneticProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [finePointer, setFinePointer] = useState(false);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  useEffect(() => {
    setFinePointer(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const active = finePointer && !reduce;

  const clamp = (v: number) => Math.max(-max, Math.min(max, v));

  return (
    <m.span
      ref={ref}
      className={className ?? "inline-flex"}
      style={active ? { x, y } : undefined}
      onPointerMove={
        active
          ? (e) => {
              const r = ref.current!.getBoundingClientRect();
              x.set(clamp((e.clientX - (r.left + r.width / 2)) * strength));
              y.set(clamp((e.clientY - (r.top + r.height / 2)) * strength));
            }
          : undefined
      }
      onPointerLeave={
        active
          ? () => {
              x.set(0);
              y.set(0);
            }
          : undefined
      }
    >
      {children}
    </m.span>
  );
}
