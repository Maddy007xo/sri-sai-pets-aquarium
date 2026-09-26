/**
 * Motion tokens — one rhythm for the whole site.
 * Luxury = restraint: few moving elements, long soft decelerations.
 */
export const ease = {
  /** Arriving elements: fast start, long settle. */
  out: [0.22, 1, 0.36, 1] as const,
  /** Symmetric, for ambient loops. */
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const duration = {
  micro: 0.2,
  ui: 0.45,
  reveal: 1.0,
  /** Exits run at ~65% of the matching enter. */
  exit: 0.3,
};

export const stagger = {
  lines: 0.09,
  items: 0.06,
};

/** Viewport settings for scroll-triggered reveals (animate once). */
export const inView = { once: true, amount: 0.25 } as const;
