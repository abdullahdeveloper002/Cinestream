"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { EASE_IN_OUT } from "@/shared/lib/motion";
import { useElementSize } from "@/shared/hooks/useElementSize";

/**
 * The reference's signature entrance for every pill (nav, tabs, buttons,
 * email field): it pops in as a dot, swells into a circle, then stretches
 * sideways from its centre to full width.
 *
 * mode "hug"  → grows to the content's natural width; content is clipped
 *               (left-aligned) while it grows, like the nav pill.
 * mode "fill" → grows to the available width; content flexes with it,
 *               like the category tabs and the email field.
 *
 * Plays on scroll-in, unless `play` is passed to drive it manually.
 */
export function GrowPill({
  play,
  delay = 0,
  duration = 0.85,
  mode = "hug",
  className,
  outerClassName,
  contentClassName,
  amount = 0.6,
  children,
}) {
  const outerRef = useRef(null);
  const contentRef = useRef(null);
  const outer = useElementSize(outerRef);
  const content = useElementSize(contentRef);
  const seen = useInView(outerRef, { once: true, amount });
  const [grown, setGrown] = useState(false);

  const active = play === undefined ? seen : play;
  const target = mode === "fill" ? outer.width : content.width;
  const circle = content.height;
  const ready = target > 0 && circle > 0;
  const open = active && ready;

  return (
    <div
      ref={outerRef}
      className={cn("flex justify-center", mode === "fill" && "w-full min-w-0", outerClassName)}
      // reserve the final footprint so neighbours never shift while it grows
      style={mode === "hug" && ready ? { width: content.width } : undefined}
    >
      <motion.div
        initial={{ width: 0, scale: 0, opacity: 0 }}
        animate={
          open
            ? { width: Math.max(target, circle), scale: 1, opacity: 1 }
            : { width: circle, scale: 0, opacity: 0 }
        }
        transition={
          grown
            ? { duration: 0.25 }
            : {
                scale: { type: "spring", stiffness: 420, damping: 24, delay },
                opacity: { duration: 0.15, delay },
                width: { duration, ease: EASE_IN_OUT, delay: delay + 0.28 },
              }
        }
        onAnimationComplete={() => {
          if (open) setGrown(true);
        }}
        className={cn(
          "relative shrink-0 overflow-hidden",
          // never let the measured px width hold the parent open when it shrinks
          mode === "fill" && "max-w-full",
          className
        )}
      >
        <div ref={contentRef} className={cn(mode === "hug" ? "w-max" : "w-full", contentClassName)}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Time (s) at which a GrowPill with these settings reaches full width. */
export const growEnd = (delay = 0, duration = 0.85) => delay + 0.28 + duration;
