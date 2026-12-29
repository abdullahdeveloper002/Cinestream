"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Hand } from "lucide-react";
import { EASE_OUT, SPRING } from "@/shared/lib/motion";
import { circularOffset } from "@/shared/lib/shapes";
import { useCarousel } from "@/shared/hooks/useCarousel";
import { useElementSize } from "@/shared/hooks/useElementSize";
import { coverflowMetrics, coverflowSlot, spreadTransition, stackedSlot } from "../lib/coverflowLayout";
import { CoverflowCard } from "./CoverflowCard";
import { PaginationDots } from "./PaginationDots";

const SWIPE_THRESHOLD = 50;

export function CoverflowCarousel({ items, initialIndex = 0 }) {
  const stageRef = useRef(null);
  const dragged = useRef(false);
  const { width: stageWidth } = useElementSize(stageRef);
  const spread = useInView(stageRef, { once: true, amount: 0.45 });
  const inView = useInView(stageRef, { amount: 0.3 });

  // After the entrance sequence, navigation switches to spring physics.
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    if (!spread) return undefined;
    const id = setTimeout(() => setEntered(true), 1400);
    return () => clearTimeout(id);
  }, [spread]);

  const { index, next, prev, goTo, setPaused } = useCarousel(items.length, {
    initial: initialIndex,
    autoplay: entered && inView,
    interval: 4200,
  });

  const { width, height, spacing } = coverflowMetrics(stageWidth || 1200);

  /** A short swipe moves one card; a long fling moves up to three. */
  const handleDragEnd = (_, info) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (Math.abs(swipe) > SWIPE_THRESHOLD) {
      const steps = Math.min(3, Math.max(1, Math.round(Math.abs(swipe) / spacing)));
      goTo(index + (swipe < 0 ? steps : -steps));
    }
    setPaused(false);
    setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Recommended for you"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      className="relative rounded-[2rem] focus-visible:outline-offset-8"
    >
      <motion.div
        ref={stageRef}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.14}
        onDragStart={() => {
          dragged.current = true;
          setPaused(true);
        }}
        onDragEnd={handleDragEnd}
        className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing"
        style={{ height: height + 40 }}
      >
        {items.map((item, i) => {
          const offset = circularOffset(i, index, items.length);
          const abs = Math.abs(offset);
          return (
            <motion.div
              key={item.id}
              aria-hidden={offset !== 0}
              initial={stackedSlot(offset)}
              animate={spread ? coverflowSlot(offset, spacing) : stackedSlot(offset)}
              transition={
                entered
                  ? { ...SPRING.carousel, filter: { duration: 0.6, ease: EASE_OUT }, opacity: { duration: 0.5 } }
                  : spreadTransition(offset)
              }
              onClick={() => {
                if (!dragged.current && offset !== 0) goTo(i);
              }}
              className="absolute left-1/2 top-5 will-change-transform"
              style={{ width, height, marginLeft: -width / 2, zIndex: 10 - abs }}
            >
              <CoverflowCard item={item} isCenter={offset === 0} captionDelay={entered ? 0.45 : 1.1} />
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-6 flex flex-col items-center gap-4 md:mt-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: spread ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 1.15 }}
        >
          <PaginationDots count={items.length} active={index} onSelect={goTo} labels={items.map((it) => it.title)} />
        </motion.div>
        <motion.p
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: spread ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="flex items-center gap-2 text-caption font-medium uppercase tracking-[0.14em] text-fg/45"
        >
          <Hand className="size-3.5" strokeWidth={1.8} />
          <span className="pointer-coarse:hidden">Drag to explore</span>
          <span className="hidden pointer-coarse:inline">Swipe to explore</span>
        </motion.p>
      </div>

      <p className="sr-only" aria-live="polite">{`${items[index].title}, rated ${items[index].rating}`}</p>
    </div>
  );
}
