"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { motion, useMotionValueEvent, useSpring } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { curvedRectPath } from "@/shared/lib/shapes";

const DIP_SPRING = { stiffness: 120, damping: 18, mass: 0.8 };

/**
 * A rounded surface whose top / bottom edges bow like a curved cinema screen
 * (the signature shape of this design). Plain number dips are spring
 * animated, so changing them morphs the outline smoothly instead of snapping.
 * A dip can also be a MotionValue: the outline then follows it frame by frame
 * (the hero carousel derives it from the strip position).
 */
const isMotionValue = (v) => v != null && typeof v === "object" && typeof v.get === "function";

export function CurvedSurface({
  radius = 32,
  dipTop = 0,
  dipBottom = 0,
  className,
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const size = useRef({ w: 0, h: 0 });
  const topSpring = useSpring(isMotionValue(dipTop) ? 0 : dipTop, DIP_SPRING);
  const bottomSpring = useSpring(isMotionValue(dipBottom) ? 0 : dipBottom, DIP_SPRING);
  const top = isMotionValue(dipTop) ? dipTop : topSpring;
  const bottom = isMotionValue(dipBottom) ? dipBottom : bottomSpring;

  const apply = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const { w, h } = size.current;
    const path = curvedRectPath(w, h, { radius, dipTop: top.get(), dipBottom: bottom.get() });
    el.style.clipPath = path === "none" ? "" : `path('${path}')`;
  }, [radius, top, bottom]);

  useEffect(() => {
    if (!isMotionValue(dipTop)) topSpring.set(dipTop);
  }, [dipTop, topSpring]);
  useEffect(() => {
    if (!isMotionValue(dipBottom)) bottomSpring.set(dipBottom);
  }, [dipBottom, bottomSpring]);
  useMotionValueEvent(top, "change", apply);
  useMotionValueEvent(bottom, "change", apply);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // clip-path resolves against the border box, so measure that (padding
    // included); contentRect would clip padded surfaces short.
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize?.[0];
      size.current = box
        ? { w: box.inlineSize, h: box.blockSize }
        : { w: el.offsetWidth, h: el.offsetHeight };
      apply();
    });
    observer.observe(el, { box: "border-box" });
    return () => observer.disconnect();
  }, [apply]);

  return (
    <motion.div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      style={{ borderRadius: radius, ...style }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
