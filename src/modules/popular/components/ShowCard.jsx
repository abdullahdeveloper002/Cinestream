"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";

const SWAP_DURATION = 0.7;

/**
 * Squircle poster slot. Dimmed by default; "lit" (featured) slots are bright.
 * Hovering a row dims everything except the hovered card (CSS named groups).
 *
 * - Entrance (first time in view): pops in on its own scattered `delay`.
 * - Category change: the card itself stays put; only the artwork crossfades.
 *   The new picture fades in on top (with a slight settle from 1.04×), and
 *   the old one is removed once it is fully covered, so there is never a
 *   flash or a dip in brightness. `swapDelay` ripples the swap across the row.
 */
export function ShowCard({ show, lit, delay = 0, swapDelay = 0 }) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, scale: 0.88 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: EASE_OUT, delay } },
      }}
      className="group/card relative size-[clamp(9.5rem,17vw,16.5rem)] shrink-0 overflow-hidden rounded-[clamp(1.75rem,2.9vw,2.75rem)] bg-surface transition-[translate] duration-500 ease-out-expo hover:-translate-y-1.5"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={show.id}
          className="absolute inset-0 will-change-[opacity,transform]"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: { duration: SWAP_DURATION, ease: EASE_OUT, delay: swapDelay },
          }}
          // stay fully opaque underneath until the new artwork has covered it
          exit={{ opacity: 0, transition: { duration: 0.01, delay: swapDelay + SWAP_DURATION } }}
        >
          <Image
            src={show.image}
            alt={show.title}
            fill
            // the tiles are already 640px JPEGs; serving the file as-is keeps
            // its URL identical to the one PopularSection pre-decodes
            unoptimized
            sizes="(min-width: 1024px) 264px, 17vw"
            className="object-cover transition-[scale] duration-700 ease-out-expo group-hover/card:scale-110"
          />
        </motion.div>
      </AnimatePresence>

      {/* dimmer */}
      <div
        className={cn(
          "absolute inset-0 bg-canvas/65 transition-opacity duration-700",
          lit ? "opacity-0 group-hover/row:opacity-100" : "opacity-100",
          "group-hover/card:opacity-0! group-focus-within/card:opacity-0!"
        )}
      />

      {/* hover: centred play disc + caption */}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/10 text-white opacity-0 transition-opacity duration-500 group-focus-within/card:opacity-100 group-hover/card:opacity-100">
        <button
          type="button"
          aria-label={`Play ${show.title}`}
          className="absolute left-1/2 top-[44%] flex size-14 -translate-x-1/2 -translate-y-1/2 scale-50 items-center justify-center rounded-full bg-lemon text-ink opacity-0 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.6)] ring-[6px] ring-lemon/25 transition-[scale,opacity] duration-500 ease-out-expo group-focus-within/card:scale-100 group-focus-within/card:opacity-100 group-hover/card:scale-100 group-hover/card:opacity-100 md:size-16"
        >
          <Play aria-hidden className="size-5 translate-x-0.5 fill-current md:size-6" />
        </button>

        <div className="absolute inset-x-4 bottom-4 translate-y-3 text-center transition-[translate] duration-500 ease-out-expo group-hover/card:translate-y-0 md:inset-x-5 md:bottom-5">
          <h3 className="truncate text-body font-semibold md:text-lead">{show.title}</h3>
          <p className="mt-0.5 text-caption text-white/70">
            {show.genre} · {show.year}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
