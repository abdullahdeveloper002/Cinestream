"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";

/**
 * Squircle poster. Dimmed by default; "lit" (featured) cards are bright.
 * Hovering a row dims everything except the hovered card (CSS named groups).
 * Entrance: pops in (fade + slight scale) on its own scattered delay.
 */
export function ShowCard({ show, lit, delay = 0 }) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, scale: 0.88 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: EASE_OUT, delay } },
      }}
      className="group/card relative size-[clamp(9.5rem,17vw,16.5rem)] shrink-0 overflow-hidden rounded-[clamp(1.75rem,2.9vw,2.75rem)] bg-surface transition-transform duration-500 ease-out-expo hover:-translate-y-1.5"
    >
      <Image
        data-fade
        src={show.image}
        alt={show.title}
        fill
        sizes="(min-width: 1024px) 264px, 17vw"
        className="object-cover transition-transform duration-700 ease-out-expo group-hover/card:scale-110"
      />

      {/* dimmer */}
      <div
        className={cn(
          "absolute inset-0 bg-canvas/65 transition-opacity duration-700",
          lit ? "opacity-0 group-hover/row:opacity-100" : "opacity-100",
          "group-hover/card:opacity-0! group-focus-within/card:opacity-0!"
        )}
      />

      {/* hover details */}
      <div className="absolute inset-0 flex items-end bg-linear-to-t from-black/80 via-black/10 to-transparent p-4 text-white opacity-0 transition-opacity duration-500 group-focus-within/card:opacity-100 group-hover/card:opacity-100 md:p-5">
        <div className="flex w-full translate-y-3 items-end justify-between gap-2 transition-transform duration-500 ease-out-expo group-hover/card:translate-y-0">
          <div className="min-w-0">
            <h3 className="truncate text-body font-semibold md:text-lead">{show.title}</h3>
            <p className="text-caption text-white/70">
              {show.genre} · {show.year}
            </p>
          </div>
          <button
            type="button"
            aria-label={`Play ${show.title}`}
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lemon text-ink md:size-10"
          >
            <Play className="size-3.5 translate-x-px fill-current" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
