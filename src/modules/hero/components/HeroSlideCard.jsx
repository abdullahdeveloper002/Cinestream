"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import { CurvedSurface } from "@/shared/components/shape/CurvedSurface";
import { EASE_OUT } from "@/shared/lib/motion";
import { SlideMeta } from "./SlideMeta";

/**
 * One poster in the hero carousel.
 *
 * - `bent`: the strip is at rest → the featured card shows the curved outline
 * - `settled`: the glide has landed → captions may fade back in
 *
 * Captions disappear immediately when a slide change starts (as in the
 * reference) and return only after the strip has re-bent.
 */
export function HeroSlideCard({ slide, isCenter, settled, bent, preload }) {
  const featured = isCenter && settled;

  return (
    <CurvedSurface
      radius={28}
      dipTop={isCenter && bent ? 14 : 0}
      dipBottom={isCenter && bent ? 10 : 0}
      className="h-full w-full bg-surface text-white"
    >
      <Image
        data-fade
        src={slide.image}
        alt=""
        fill
        draggable={false}
        preload={preload}
        sizes="(min-width: 768px) 56vw, 82vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-black/5" />

      {/* Neighbour title */}
      <motion.h3
        aria-hidden={isCenter}
        initial={{ opacity: 0 }}
        animate={{ opacity: !isCenter && settled ? 1 : 0 }}
        transition={!isCenter && settled ? { duration: 0.5, delay: 0.35 } : { duration: 0.12 }}
        className="absolute bottom-[11%] left-[7%] hidden max-w-[8ch] text-[clamp(1rem,1.9vw,1.75rem)] font-medium leading-[1.15] text-white/75 md:block"
      >
        {slide.title}
      </motion.h3>

      {/* Featured content */}
      <AnimatePresence>
        {featured && (
          <motion.div
            key="featured"
            className="absolute inset-0"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 }}
              className="absolute left-[4.5%] top-[9%] flex items-center gap-2 rounded-full bg-black/25 py-1.5 pl-1.5 pr-3.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md md:text-sm"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-lemon text-ink md:size-7">
                <Play className="size-3 translate-x-px fill-current md:size-3.5" />
              </span>
              CineStream Originals
            </motion.span>

            <div className="absolute inset-x-[4.5%] bottom-[9%] flex items-end justify-between gap-6">
              <motion.h3
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.1 }}
                className="max-w-[9ch] text-[clamp(1.5rem,3.1vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.01em]"
              >
                {slide.title}
              </motion.h3>
              <SlideMeta slide={slide} className="hidden sm:flex" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </CurvedSurface>
  );
}
