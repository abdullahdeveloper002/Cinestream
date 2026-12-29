"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Pause } from "lucide-react";
import { CurvedSurface } from "@/shared/components/shape/CurvedSurface";
import { EASE_OUT } from "@/shared/lib/motion";
import { MEDIA } from "@/shared/data/media";

const POP = { type: "spring", stiffness: 360, damping: 22 };

/**
 * TV + phone composition. The TV is the signature bent screen: it settles
 * from a deep bow to a gentle one as it arrives, then the phone slides up
 * in front of it and the info chip pops in.
 */
export function DevicesShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[40rem] pb-10 pr-6 sm:pr-10 lg:max-w-none">
      {/* TV */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ duration: 0.9, ease: EASE_OUT }}
      >
        <CurvedSurface
          radius={26}
          dipTop={inView ? 12 : 44}
          dipBottom={inView ? 8 : 30}
          className="relative aspect-[16/10] w-full bg-surface text-white"
        >
          <Image
        data-fade
            src={MEDIA.wide.market}
            alt="A lively fantasy market playing on a smart TV"
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-5 pb-6 pt-16 sm:px-7">
            <p className="text-caption font-medium uppercase tracking-[0.18em] text-lemon">Now playing</p>
            <p className="mt-1 text-lead font-semibold sm:text-heading">Neon Nights · S2 E4</p>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/20">
              <motion.div
                className="h-full rounded-full bg-lemon"
                initial={{ width: "0%" }}
                animate={inView ? { width: "62%" } : undefined}
                transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.6 }}
              />
            </div>
          </div>
        </CurvedSurface>
        {/* stand */}
        <div aria-hidden className="mx-auto mt-3 h-2 w-1/3 rounded-full bg-surface-2" />
      </motion.div>

      {/* Phone */}
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.35 }}
        className="absolute bottom-0 right-0 w-[29%] min-w-[7.5rem]"
      >
        <div className="relative aspect-[9/18.5] overflow-hidden rounded-[1.6rem] border-[5px] border-surface-2 bg-ink text-white shadow-[0_30px_70px_-20px_rgb(var(--c-shadow))]">
          <Image data-fade src={MEDIA.tall.rainyHood} alt="" fill sizes="12rem" className="object-cover" />
          <span aria-hidden className="absolute left-1/2 top-2 h-1.5 w-1/3 -translate-x-1/2 rounded-full bg-black/70" />
          <div className="absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-2xl bg-black/55 p-2 backdrop-blur-md">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-lemon text-ink">
              <Pause aria-hidden className="size-3 fill-current" />
            </span>
            <span className="min-w-0 text-[10px] leading-tight">
              <span className="block truncate font-semibold">Long Walk Home</span>
              <span className="block text-white/60">Downloaded</span>
            </span>
          </div>
        </div>
      </motion.div>

      {/* Chips */}
      <motion.span
        initial={{ opacity: 0, scale: 0.6 }}
        animate={inView ? { opacity: 1, scale: 1 } : undefined}
        transition={{ ...POP, delay: 0.8 }}
        className="absolute -top-3 left-4 rounded-full bg-lemon px-4 py-2 text-caption font-bold text-ink sm:left-8 sm:text-small"
      >
        4K · HDR · Spatial audio
      </motion.span>
    </div>
  );
}
