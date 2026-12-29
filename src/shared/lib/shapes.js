/**
 * Builds an SVG path for a rounded rectangle whose top (and optionally
 * bottom) edge bows downward like a curved cinema screen.
 *
 * Used as a CSS `clip-path: path(...)`, so it is resolution independent and
 * keeps true circular corners at any aspect ratio (unlike objectBoundingBox
 * clip paths, which distort corners).
 *
 * @param {number} w        width in px
 * @param {number} h        height in px
 * @param {object} options
 * @param {number} options.radius     corner radius
 * @param {number} options.dipTop     how far the middle of the top edge sinks
 * @param {number} options.dipBottom  how far the middle of the bottom edge sinks
 */
export function curvedRectPath(w, h, { radius = 32, dipTop = 0, dipBottom = 0 } = {}) {
  if (!w || !h) return "none";
  const r = Math.min(radius, w / 2, h / 2);
  const f = (n) => Math.round(n * 100) / 100;

  // Top edge: corners stay at y=0 and the middle sinks to `dipTop`.
  // Bottom edge: corners lift to h-dipBottom and the middle reaches y=h,
  // so the whole surface reads as "bent" downward in the centre.
  // A quadratic's midpoint sits halfway to its control point, hence the 2×.
  const topCtrl = dipTop * 2;
  const bottomY = h - dipBottom;
  const bottomCtrl = h + dipBottom;

  return [
    `M 0 ${f(r)}`,
    `A ${f(r)} ${f(r)} 0 0 1 ${f(r)} 0`,
    `Q ${f(w / 2)} ${f(topCtrl)} ${f(w - r)} 0`,
    `A ${f(r)} ${f(r)} 0 0 1 ${f(w)} ${f(r)}`,
    `L ${f(w)} ${f(bottomY - r)}`,
    `A ${f(r)} ${f(r)} 0 0 1 ${f(w - r)} ${f(bottomY)}`,
    `Q ${f(w / 2)} ${f(bottomCtrl)} ${f(r)} ${f(bottomY)}`,
    `A ${f(r)} ${f(r)} 0 0 1 0 ${f(bottomY - r)}`,
    "Z",
  ].join(" ");
}

/** Wrap a carousel offset into the range [-half, half]. */
export function circularOffset(index, active, length) {
  let offset = index - active;
  const half = Math.floor(length / 2);
  if (offset > half) offset -= length;
  if (offset < -half) offset += length;
  return offset;
}
