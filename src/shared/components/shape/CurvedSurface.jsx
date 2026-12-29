"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { motion, useMotionValueEvent, useSpring } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { curvedRectPath } from "@/shared/lib/shapes";

const DIP_SPRING = { stiffness: 120, damping: 18, mass: 0.8 };

/**
 * A rounded surface whose top / bottom edges bow like a curved cinema screen
 * (the signature shape of this design). The dip values are spring-animated,
 * so changing them morphs the outline smoothly instead of snapping.
 */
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
  const top = useSpring(dipTop, DIP_SPRING);
  const bottom = useSpring(dipBottom, DIP_SPRING);

  const apply = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const { w, h } = size.current;
    const path = curvedRectPath(w, h, { radius, dipTop: top.get(), dipBottom: bottom.get() });
    el.style.clipPath = path === "none" ? "" : `path('${path}')`;
  }, [radius, top, bottom]);

  useEffect(() => {
    top.set(dipTop);
  }, [dipTop, top]);
  useEffect(() => {
    bottom.set(dipBottom);
  }, [dipBottom, bottom]);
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
