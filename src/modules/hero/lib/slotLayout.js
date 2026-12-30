/**
 * Geometry of the "bent screen" hero carousel.
 *
 * At rest every card sits on an invisible downward arc: the centre card is
 * wide and flat, the neighbours are narrower, lifted and sheared so their
 * outer edge rides higher, which together reads as one curved cinema screen.
 *
 * The strip position is continuous (a float slide index), so a card that is
 * half-way between two slots gets geometry blended from both. That is what
 * makes dragging and gliding smooth: nothing snaps from slot to slot.
 *
 * All horizontal values are % of the track width so the layout is fluid.
 */
export const HERO_LAYOUT = {
  desktop: { side: 22, gap: 1.1, lift: [0, -18, -54], skew: [0, 4.5, 8] },
  mobile: { side: 9, gap: 2.4, lift: [0, -8, -26], skew: [0, 3, 6] },
};

export const HERO_MOTION = {
  /** glide onto a slide: slightly over-damped, so it eases in without bouncing */
  glide: { type: "spring", stiffness: 70, damping: 18, mass: 1, restDelta: 0.0005 },
  /** wheel / trackpad steps: quick ease toward the scrolled position */
  wheel: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  /** ms after the last wheel event before settling onto the nearest slide */
  wheelSettle: 160,
  autoplay: 5200,
};

const wrap = (value, length) => ((value % length) + length) % length;

/** Signed distance of card `i` from the (fractional) position, in [-n/2, n/2). */
export function continuousOffset(i, position, length) {
  let offset = wrap(i - position, length);
  if (offset >= length / 2) offset -= length;
  return offset;
}

export const slideIndex = (position, length) => wrap(Math.round(position), length);

/** Geometry of the slot at a whole-number offset (beyond ±2 = parked off-screen). */
function slot(offset, { side, gap, lift, skew }) {
  const o = Math.max(-2, Math.min(2, offset));
  const abs = Math.abs(o);
  const dir = Math.sign(o);
  const center = 100 - 2 * side - 2 * gap;

  let left;
  let width = side;
  if (o === 0) {
    left = side + gap;
    width = center;
  } else if (o === -1) left = 0;
  else if (o === 1) left = 100 - side;
  else if (o < 0) left = -(side + gap);
  else left = 100 + gap;

  return {
    left,
    width,
    y: lift[abs],
    // left cards shear down toward the centre, right cards mirror it
    skewY: -dir * skew[abs],
    opacity: abs >= 2 ? 0 : 1,
  };
}

const lerp = (a, b, t) => a + (b - a) * t;

/** Geometry for any fractional offset, blended between the two nearest slots. */
export function heroGeometry(offset, layout) {
  const lo = Math.floor(offset);
  const t = offset - lo;
  const a = slot(lo, layout);
  if (t === 0) return a;
  const b = slot(lo + 1, layout);
  return {
    left: lerp(a.left, b.left, t),
    width: lerp(a.width, b.width, t),
    y: lerp(a.y, b.y, t),
    skewY: lerp(a.skewY, b.skewY, t),
    opacity: lerp(a.opacity, b.opacity, t),
  };
}

/** Distance between the centre card and a neighbour, as % of the track width. */
export const stepPercent = ({ side }) => 50 - side / 2;
