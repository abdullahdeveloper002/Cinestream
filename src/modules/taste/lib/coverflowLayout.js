/**
 * Coverflow geometry. Cards follow the same "bent screen" arc as the hero:
 * neighbours shear toward the centre, outer cards ride higher.
 */
const LIFT = [0, 10, -10, -10];
const SKEW = [0, 5, 8.5, 8.5];

export function coverflowSlot(offset, spacing) {
  const abs = Math.min(Math.abs(offset), 3);
  const dir = Math.sign(offset);
  return {
    x: offset * spacing,
    y: LIFT[abs],
    skewY: -dir * SKEW[abs],
    scale: 1,
    opacity: abs <= 2 ? 1 : 0,
    filter: abs === 0 ? "brightness(1)" : "brightness(0.82)",
  };
}

/** Pre-reveal state: the deck hides behind a dim centre card. */
export function stackedSlot(offset) {
  return {
    x: offset * 24,
    y: 12,
    skewY: 0,
    scale: 0.96,
    opacity: 0,
    filter: "brightness(0.45)",
  };
}

/**
 * Entrance from the reference: the centre card fades up first, then the
 * neighbours slide out from behind it, then the outer pair.
 */
export function spreadTransition(offset) {
  const abs = Math.min(Math.abs(offset), 3);
  const delay = [0, 0.25, 0.45, 0.45][abs];
  return {
    duration: 0.85,
    ease: [0.22, 1, 0.36, 1],
    delay,
    opacity: { duration: abs === 0 ? 0.7 : 0.5, delay },
    filter: { duration: 0.9, delay: delay + 0.1 },
  };
}

/** Card size scales with the stage; spacing keeps a slight overlap. */
export function coverflowMetrics(stageWidth) {
  const width = Math.round(Math.min(320, Math.max(196, stageWidth * 0.215)));
  return { width, height: Math.round(width * 1.6), spacing: Math.round(width * 0.92) };
}
