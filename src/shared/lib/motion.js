/**
 * Motion tokens. Every animation in the app pulls from here so timing
 * feels like one system rather than a collection of one-offs.
 */

export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.65, 0, 0.35, 1];

export const DURATION = {
  fast: 0.35,
  base: 0.6,
  slow: 0.9,
  slower: 1.2,
};

export const SPRING = {
  soft: { type: "spring", stiffness: 140, damping: 22, mass: 0.9 },
  snappy: { type: "spring", stiffness: 320, damping: 32 },
  carousel: { type: "spring", stiffness: 170, damping: 26, mass: 1 },
};

/** Viewport config used by every scroll-triggered reveal. */
export const VIEWPORT = { once: true, amount: 0.35 };

export const fadeUp = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: DURATION.slow, ease: EASE_OUT, delay },
  }),
};

export const fade = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: DURATION.base, ease: EASE_OUT, delay },
  }),
};

export const staggerContainer = (stagger = 0.08, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});
