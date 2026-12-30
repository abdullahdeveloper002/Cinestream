"use client";

import Image from "next/image";
import { AnimatePresence, motion, useTransform } from "framer-motion";
import { CurvedSurface } from "@/shared/components/shape/CurvedSurface";
import { EASE_OUT } from "@/shared/lib/motion";

/**
 * One poster in the hero carousel.
 *
 * - `curve`: 0..1 motion value, how close this card is to the centre slot;
 *   the bent outline scales with it, so it forms while the card glides in
 * - `settled`: the glide has landed → captions may fade back in
 *
 * Captions disappear immediately when a slide change starts (as in the
 * reference) and return only after the strip has re-bent.
 */
export function HeroSlideCard({ slide, isCenter, settled, curve, preload }) {
  const featured = isCenter && settled;
  const dipTop = useTransform(curve, (c) => 14 * c);
  const dipBottom = useTransform(curve, (c) => 10 * c);

  return (
    <CurvedSurface
      radius={28}
      dipTop={dipTop}
      dipBottom={dipBottom}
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
            <div className="absolute inset-x-[6%] bottom-[10%]">
              <motion.h3
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.1 }}
                className="max-w-[12ch] text-[clamp(1.5rem,3.1vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.01em]"
              >
                {slide.title}
              </motion.h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </CurvedSurface>
  );
}
