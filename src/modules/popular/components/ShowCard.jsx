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

      {/* hover: centred play disc + caption */}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/10 text-white opacity-0 transition-opacity duration-500 group-focus-within/card:opacity-100 group-hover/card:opacity-100">
        <button
          type="button"
          aria-label={`Play ${show.title}`}
          className="absolute left-1/2 top-[44%] flex size-14 -translate-x-1/2 -translate-y-1/2 scale-50 items-center justify-center rounded-full bg-lemon text-ink opacity-0 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.6)] ring-[6px] ring-lemon/25 transition-[transform,opacity] duration-500 ease-out-expo group-focus-within/card:scale-100 group-focus-within/card:opacity-100 group-hover/card:scale-100 group-hover/card:opacity-100 md:size-16"
        >
          <Play aria-hidden className="size-5 translate-x-0.5 fill-current md:size-6" />
        </button>

        <div className="absolute inset-x-4 bottom-4 translate-y-3 text-center transition-transform duration-500 ease-out-expo group-hover/card:translate-y-0 md:inset-x-5 md:bottom-5">
          <h3 className="truncate text-body font-semibold md:text-lead">{show.title}</h3>
          <p className="mt-0.5 text-caption text-white/70">
            {show.genre} · {show.year}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
