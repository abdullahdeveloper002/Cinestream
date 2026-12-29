"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import { EASE_OUT } from "@/shared/lib/motion";

export function CoverflowCard({ item, isCenter, captionDelay = 0.45 }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-card bg-surface text-white shadow-[0_30px_60px_-30px_rgb(var(--c-shadow))]">
      <Image
        data-fade
        src={item.image}
        alt=""
        fill
        draggable={false}
        sizes="(min-width: 768px) 320px, 220px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

      <AnimatePresence>
        {isCenter && (
          <motion.div
            key="caption"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            // reference: the caption fades in only once the card has landed
            transition={{ duration: 0.55, ease: EASE_OUT, delay: captionDelay }}
            className="absolute inset-x-5 bottom-6 flex items-end justify-between gap-3"
          >
            <div>
              <span className="mb-2 inline-block rounded-full bg-white/15 px-2.5 py-1 text-caption font-medium uppercase tracking-wider text-white/85 backdrop-blur-md">
                {item.genre}
              </span>
              <h3 className="max-w-[7ch] text-heading font-extrabold">
                {item.title}
              </h3>
            </div>
            <span className="mb-1 flex items-center gap-1 text-small font-medium text-lemon">
              <Star className="size-4 fill-current" aria-hidden />
              {item.rating.toFixed(1)}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
