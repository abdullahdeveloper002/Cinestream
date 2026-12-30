"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { BREAKPOINTS, useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { useElementSize } from "@/shared/hooks/useElementSize";
import { HERO_LAYOUT, HERO_MOTION, continuousOffset, heroGeometry, slideIndex, stepPercent } from "../lib/slotLayout";
import { HeroSlideCard } from "./HeroSlideCard";

const ENTRANCE_MS = 900;
/** How far a flick carries on after release, in seconds of its velocity. */
const FLICK_CARRY = 0.22;

/** One card, positioned straight from the strip's position (no React re-render per frame). */
function TrackCard({ slide, i, count, position, layout, isCenter, settled, play, preload, onSelect }) {
  const geometry = (p) => heroGeometry(continuousOffset(i, p, count), layout);
  const left = useTransform(position, (p) => `${geometry(p).left}%`);
  const width = useTransform(position, (p) => `${geometry(p).width}%`);
  const y = useTransform(position, (p) => geometry(p).y);
  const skewY = useTransform(position, (p) => geometry(p).skewY);
  const opacity = useTransform(position, (p) => geometry(p).opacity);
  const zIndex = useTransform(position, (p) => 10 - Math.round(Math.abs(continuousOffset(i, p, count))));
  // bend: follows the card's distance from the centre (smoothstep), so the
  // outline forms as it glides into place, gated by the entrance
  const enabled = useSpring(play ? 1 : 0, { stiffness: 120, damping: 18, mass: 0.8 });
  useEffect(() => {
    enabled.set(play ? 1 : 0);
  }, [play, enabled]);
  const curve = useTransform([position, enabled], ([p, e]) => {
    const n = Math.max(0, 1 - Math.abs(continuousOffset(i, p, count)));
    return n * n * (3 - 2 * n) * e;
  });

  return (
    <motion.div
      aria-hidden={!isCenter}
      style={{ left, width, y, skewY, opacity, zIndex }}
      onClick={() => onSelect(i)}
      className="absolute top-0 h-full will-change-transform"
    >
      {/* entrance: rises from below the fold */}
      <motion.div
        className="h-full w-full"
        initial={{ y: 240, opacity: 0.3 }}
        animate={play ? { y: 0, opacity: 1 } : { y: 240, opacity: 0.3 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      >
        <HeroSlideCard slide={slide} isCenter={isCenter} settled={settled} curve={curve} preload={preload} />
      </motion.div>
    </motion.div>
  );
}

/**
 * Bent-screen hero carousel with smooth, continuous horizontal motion.
 *
 * The strip position is one motion value (a fractional slide index). Every
 * card derives its place on the curve from it, so:
 *  - dragging / swiping moves the strip with the pointer,
 *  - a trackpad swipe or Shift + wheel scrolls it sideways,
 *  - on release it eases onto the nearest slide (a flick carries further),
 *  - autoplay, ← → keys and clicking a neighbour glide the same way.
 * Autoplay pauses on hover and while off-screen.
 */
export function CurvedCarousel({ slides, play = true, className }) {
  const count = slides.length;
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const glideRef = useRef(null);
  const targetRef = useRef(0);
  const panStart = useRef(0);
  const dragged = useRef(false);
  const wheelTimer = useRef(null);

  const [entered, setEntered] = useState(false);
  const [moving, setMoving] = useState(false);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);

  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery(BREAKPOINTS.md, true);
  const inView = useInView(rootRef, { amount: 0.3 });
  const { width: trackWidth } = useElementSize(trackRef);
  const layout = isDesktop ? HERO_LAYOUT.desktop : HERO_LAYOUT.mobile;
  const stepPx = Math.max(1, (trackWidth * stepPercent(layout)) / 100);

  const position = useMotionValue(0);
  useMotionValueEvent(position, "change", (p) => setIndex(slideIndex(p, count)));

  const stopGlide = () => glideRef.current?.stop();

  /** Ease the strip to a (whole-number) position. */
  const glideTo = useCallback(
    (target, velocity = 0) => {
      glideRef.current?.stop();
      targetRef.current = target;
      if (reduceMotion) {
        position.set(target);
        setMoving(false);
        return;
      }
      setMoving(true);
      glideRef.current = animate(position, target, {
        ...HERO_MOTION.glide,
        velocity,
        onComplete: () => setMoving(false),
      });
    },
    [position, reduceMotion]
  );

  const step = useCallback((dir) => glideTo(Math.round(targetRef.current) + dir), [glideTo]);

  // entrance, then autoplay may start
  useEffect(() => {
    if (!play) return undefined;
    const id = setTimeout(() => setEntered(true), ENTRANCE_MS);
    return () => clearTimeout(id);
  }, [play]);

  // autoplay: one smooth glide every few seconds while visible and idle
  useEffect(() => {
    if (!play || !entered || !inView || paused || moving || count < 2) return undefined;
    const id = setTimeout(() => step(1), HERO_MOTION.autoplay);
    return () => clearTimeout(id);
  }, [play, entered, inView, paused, moving, count, step, index]);

  // trackpad / Shift + wheel: horizontal scrolling moves the strip
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const dx = horizontal ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return; // plain vertical scrolling: leave it to the page
      e.preventDefault();
      glideRef.current?.stop();
      setMoving(true);
      targetRef.current += dx / stepPx;
      glideRef.current = animate(position, targetRef.current, HERO_MOTION.wheel);
      clearTimeout(wheelTimer.current);
      wheelTimer.current = setTimeout(() => glideTo(Math.round(targetRef.current)), HERO_MOTION.wheelSettle);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(wheelTimer.current);
    };
  }, [glideTo, position, stepPx]);

  useEffect(() => () => glideRef.current?.stop(), []);

  const select = (i) => {
    if (dragged.current) return;
    const offset = Math.round(continuousOffset(i, position.get(), count));
    if (offset !== 0) glideTo(Math.round(position.get()) + offset);
  };

  const settled = entered && !moving;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured series"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className={cn("relative select-none rounded-[2rem] focus-visible:outline-offset-8", className)}
    >
      <motion.div
        ref={trackRef}
        onPanStart={() => {
          stopGlide();
          clearTimeout(wheelTimer.current);
          dragged.current = true;
          panStart.current = position.get();
          setMoving(true);
        }}
        onPan={(_, info) => {
          position.set(panStart.current - info.offset.x / stepPx);
        }}
        onPanEnd={(_, info) => {
          const velocity = -info.velocity.x / stepPx; // slides per second
          glideTo(Math.round(position.get() + velocity * FLICK_CARRY), velocity);
          // let the click that follows pointer-up see that this was a drag
          setTimeout(() => {
            dragged.current = false;
          }, 0);
        }}
        className="relative h-[clamp(14rem,29vw,27rem)] cursor-grab touch-pan-y active:cursor-grabbing"
      >
        {slides.map((slide, i) => {
          const abs = Math.abs(Math.round(continuousOffset(i, index, count)));
          return (
            <TrackCard
              key={slide.id}
              slide={slide}
              i={i}
              count={count}
              position={position}
              layout={layout}
              isCenter={i === index}
              settled={settled}
              play={play}
              preload={abs <= 1}
              onSelect={select}
            />
          );
        })}
      </motion.div>

      <p className="sr-only" aria-live="polite">
        {`Slide ${index + 1} of ${count}: ${slides[index].title}`}
      </p>
    </div>
  );
}
