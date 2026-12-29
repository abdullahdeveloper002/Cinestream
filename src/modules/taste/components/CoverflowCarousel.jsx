"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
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

  const handleDragEnd = (_, info) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -SWIPE_THRESHOLD) next();
    else if (swipe > SWIPE_THRESHOLD) prev();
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
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="relative rounded-[2rem] focus-visible:outline-offset-8"
    >
      <motion.div
        ref={stageRef}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.14}
        onDragStart={() => {
          dragged.current = true;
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

      <div className="mt-8 flex flex-col items-center gap-5">
        {/* the frosted ← → disc; each half is its own control */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={spread ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.9 }}
          className="flex h-[4.5rem] w-[4.5rem] overflow-hidden rounded-full border border-fg/15 bg-fg/[0.06] backdrop-blur-md"
        >
          <button
            type="button"
            aria-label="Previous title"
            onClick={prev}
            className="bubble flex flex-1 items-center justify-end pr-1 text-fg/90 [--bubble-size:420%] focus-visible:outline-none"
          >
            <ArrowLeft className="size-4" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            aria-label="Next title"
            onClick={next}
            className="bubble flex flex-1 items-center justify-start pl-1 text-fg/90 [--bubble-size:420%] focus-visible:outline-none"
          >
            <ArrowRight className="size-4" strokeWidth={1.6} />
          </button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: spread ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 1.15 }}
        >
          <PaginationDots count={items.length} active={index} onSelect={goTo} labels={items.map((it) => it.title)} />
        </motion.div>
      </div>

      <p className="sr-only" aria-live="polite">{`${items[index].title}, rated ${items[index].rating}`}</p>
    </div>
  );
}
