/**
 * Geometry of the "bent screen" hero carousel.
 *
 * At rest every card sits on an invisible downward arc: the centre card is
 * wide and flat, the neighbours are narrower, lifted and sheared so their
 * outer edge rides higher, which together reads as one curved cinema screen.
 *
 * While sliding (as in the reference) the strip "un-bends": every card goes
 * flat and shrinks slightly, glides to its new slot, then bends back.
 *
 * All horizontal values are % of the track width so the layout is fluid.
 */
export const HERO_LAYOUT = {
  desktop: { side: 22, gap: 1.1, lift: [0, -18, -54], skew: [0, 4.5, 8] },
  mobile: { side: 9, gap: 2.4, lift: [0, -8, -26], skew: [0, 3, 6] },
};

export const HERO_MOTION = {
  slide: 0.95, // s: flat glide between slots
  settle: 0.5, // s: re-bend once the glide lands
  movingFor: 950, // ms the strip stays flat after a navigation
  flatScale: 0.9,
};

export function heroSlot(offset, { side, gap, lift, skew }, { moving = false } = {}) {
  const center = 100 - 2 * side - 2 * gap;
  const abs = Math.min(Math.abs(offset), 2);
  const dir = Math.sign(offset);

  let left;
  let width = side;
  if (offset === 0) {
    left = side + gap;
    width = center;
  } else if (offset === -1) left = 0;
  else if (offset === 1) left = 100 - side;
  else if (offset < 0) left = -(side + gap);
  else left = 100 + gap;

  return {
    left: `${left}%`,
    width: `${width}%`,
    y: moving ? 0 : lift[abs],
    // left cards shear down toward the centre, right cards mirror it
    skewY: moving ? 0 : -dir * skew[abs],
    scale: moving ? HERO_MOTION.flatScale : 1,
    opacity: abs >= 2 ? 0 : 1,
  };
}
