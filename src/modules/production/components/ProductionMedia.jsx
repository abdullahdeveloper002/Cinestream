"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Play } from "lucide-react";
import { EASE_OUT, VIEWPORT } from "@/shared/lib/motion";

const RISE_DELAY = 0.75;

/**
 * Feature image. As in the reference, it rises up out of a mask line at its
 * own bottom edge (the frame stays put; the picture slides up into it).
 */
export function ProductionMedia({ src }) {
  const ref = useRef(null);
  const inView = useInView(ref, VIEWPORT);

  return (
    <figure ref={ref} className="group relative aspect-[16/10] w-full overflow-hidden rounded-card">
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-card bg-[#e9773b]"
        initial={{ y: "100%" }}
        animate={{ y: inView ? "0%" : "100%" }}
        transition={{ duration: 1.05, ease: EASE_OUT, delay: RISE_DELAY }}
      >
        <Image
        data-fade
          src={src}
          alt="A vintage film camera on a warm studio set"
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
        />
        {/* warm orange grade to match the reference art direction */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(240,138,60,0.45),rgba(233,118,58,0.15)_55%,rgba(0,0,0,0.25))] mix-blend-multiply" />

        <motion.figcaption
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.6, delay: RISE_DELAY + 1 }}
          className="absolute bottom-3 right-3 flex items-center gap-3 sm:bottom-5 sm:right-5 rounded-full border border-white/20 bg-black/30 py-2 pl-2 pr-5 text-small text-white backdrop-blur-md"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-lemon text-ink">
            <Play className="size-3.5 translate-x-px fill-current" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block font-semibold">Showreel 2026</span>
            <span className="block text-caption text-white/70">02:14 · Behind the scenes</span>
          </span>
        </motion.figcaption>
      </motion.div>
    </figure>
  );
}
