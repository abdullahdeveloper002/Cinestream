"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/shared/lib/motion";
import { SHOWCASE_SLIDES } from "../data/auth";

const INTERVAL = 7000;

/**
 * Full page artwork behind the auth card. Slides crossfade with a slow settle
 * zoom under a dark scrim, so the card always has calm contrast. A small
 * "now streaming" caption sits bottom left on larger screens.
 */
export function AuthBackdrop() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const slide = SHOWCASE_SLIDES[index];

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % SHOWCASE_SLIDES.length),
      INTERVAL,
    );
    return () => clearTimeout(id);
  }, [index, reduceMotion]);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-ink">
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.01, delay: 1.4 } }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: INTERVAL / 1000 + 1.5, ease: "linear" }}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              preload={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* scrim: darker in the middle where the card sits, a touch lighter at the edges */}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,rgb(0_0_0/0.35),transparent_75%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/70 to-transparent" />

      <div className="absolute bottom-8 left-8 hidden lg:block">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={slide.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: EASE_OUT, delay: 0.3 },
            }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="text-small text-white/60"
          >
            <span className="font-semibold uppercase tracking-[0.16em] text-white/45">
              {slide.eyebrow}
            </span>
            <span className="mx-2 text-white/30">·</span>
            <span className="font-medium text-white/85">{slide.title}</span>
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
