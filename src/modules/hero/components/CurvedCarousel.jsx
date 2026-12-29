"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { EASE_IN_OUT, EASE_OUT } from "@/shared/lib/motion";
import { circularOffset } from "@/shared/lib/shapes";
import { useCarousel } from "@/shared/hooks/useCarousel";
import { BREAKPOINTS, useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { HERO_LAYOUT, HERO_MOTION, heroSlot } from "../lib/slotLayout";
import { HeroSlideCard } from "./HeroSlideCard";

const SWIPE_THRESHOLD = 60;
const ENTRANCE_MS = 900;

/**
 * Bent-screen hero carousel.
 *
 * Motion (from the reference): on reveal the cards rise from below the fold.
 * On every slide change the captions drop out, the strip flattens and
 * shrinks, glides one slot, then bends back and the captions return.
 *
 * Input: drag / swipe, click a neighbour, ← → keys; autoplay pauses on
 * hover and when off-screen.
 */
export function CurvedCarousel({ slides, play = true, className }) {
  const rootRef = useRef(null);
  const dragged = useRef(false);
  const settleTimer = useRef(null);
  const [entered, setEntered] = useState(false);
  const [moving, setMoving] = useState(false);

  const isDesktop = useMediaQuery(BREAKPOINTS.md, true);
  const inView = useInView(rootRef, { amount: 0.3 });
  const layout = isDesktop ? HERO_LAYOUT.desktop : HERO_LAYOUT.mobile;

  const handleChange = useCallback(() => {
    setMoving(true);
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => setMoving(false), HERO_MOTION.movingFor);
  }, []);

  const { index, next, prev, goTo, setPaused } = useCarousel(slides.length, {
    autoplay: play && entered && inView,
    interval: 5200,
    onChange: handleChange,
  });

  useEffect(() => {
    if (!play) return undefined;
    const id = setTimeout(() => setEntered(true), ENTRANCE_MS);
    return () => clearTimeout(id);
  }, [play]);

  useEffect(() => () => clearTimeout(settleTimer.current), []);

  const settled = entered && !moving;

  const handleDragEnd = (_, info) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -SWIPE_THRESHOLD) next();
    else if (swipe > SWIPE_THRESHOLD) prev();
    // let the click that follows pointer-up see that this was a drag
    setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  const transition = entered
    ? {
        left: { duration: HERO_MOTION.slide, ease: EASE_IN_OUT },
        width: { duration: HERO_MOTION.slide, ease: EASE_IN_OUT },
        scale: { duration: moving ? 0.35 : HERO_MOTION.settle, ease: EASE_OUT },
        y: { duration: moving ? 0.35 : HERO_MOTION.settle, ease: EASE_OUT },
        skewY: { duration: moving ? 0.35 : HERO_MOTION.settle, ease: EASE_OUT },
        opacity: { duration: 0.5 },
      }
    : { duration: 0.8, ease: EASE_OUT };

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured series"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className={cn("relative select-none rounded-[2rem] focus-visible:outline-offset-8", className)}
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.16}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDragEnd={handleDragEnd}
        className="relative h-[clamp(14rem,29vw,27rem)] cursor-grab touch-pan-y active:cursor-grabbing"
      >
        {slides.map((slide, i) => {
          const offset = circularOffset(i, index, slides.length);
          const abs = Math.abs(offset);
          const slot = heroSlot(offset, layout, { moving });
          // entrance: risen from below the fold, faint
          const hidden = { ...slot, y: slot.y + 240, opacity: abs >= 2 ? 0 : 0.3 };

          return (
            <motion.div
              key={slide.id}
              aria-hidden={offset !== 0}
              initial={hidden}
              animate={play ? slot : hidden}
              transition={transition}
              style={{ zIndex: 10 - abs }}
              onClick={() => {
                if (!dragged.current && offset !== 0) goTo(i);
              }}
              className="absolute top-0 h-full will-change-transform"
            >
              <HeroSlideCard
                slide={slide}
                isCenter={offset === 0}
                settled={settled}
                bent={entered ? !moving : play}
                preload={abs <= 1}
              />
            </motion.div>
          );
        })}
      </motion.div>

      <p className="sr-only" aria-live="polite">
        {`Slide ${index + 1} of ${slides.length}: ${slides[index].title}`}
      </p>
    </div>
  );
}
