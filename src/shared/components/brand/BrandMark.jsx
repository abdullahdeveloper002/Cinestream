"use client";

import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

/**
 * The cursor triangle from the reference, reused as the logo mark (and favicon).
 * The path starts halfway down the left edge, not at the top-left corner: the
 * outline is drawn with a dash, and a dash's start and end never form a join,
 * so starting on a corner left a notch there. On a straight edge the seam is
 * invisible and all three corners get a proper rounded join.
 */
export const MARK_PATH = "M8 15V4.8L25.4 15 8 25.2Z";

/**
 * Outlined, softly filled "play-cursor" triangle. Inherits `currentColor`.
 * With `draw`, the outline traces itself in and the fill fades up after.
 */
export function BrandMark({ className, draw = false, delay = 0 }) {
  return (
    <svg viewBox="0 0 30 30" aria-hidden className={cn("shrink-0 overflow-visible", className)}>
      <motion.path
        d={MARK_PATH}
        fill="currentColor"
        initial={draw ? { fillOpacity: 0 } : false}
        animate={{ fillOpacity: 0.18 }}
        transition={{ delay: delay + 0.55, duration: 0.4 }}
      />
      <motion.path
        d={MARK_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.8}
        strokeLinejoin="round"
        strokeLinecap="round"
        initial={draw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ delay, duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}
