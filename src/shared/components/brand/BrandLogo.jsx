"use client";

import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { siteConfig } from "@/shared/config/site";
import { EASE_OUT } from "@/shared/lib/motion";
import { BrandMark } from "./BrandMark";

/**
 * The CINESTREAM letters. Every logo on the site renders this exact
 * structure (one inline-block per letter, the same masked line box), so the
 * splash logo and the navbar logo have identical proportions. That lets the
 * intro hand-off scale it uniformly: it only moves and shrinks, never
 * stretches taller and snaps back. With `rise`, the letters slide up out of
 * the mask one by one.
 */
export function BrandWordmark({ rise = false, delay = 0, stagger = 0.055 }) {
  const text = siteConfig.wordmark;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex overflow-hidden pb-[0.06em]">
        {text.split("").map((char, i) =>
          rise ? (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ delay: delay + i * stagger, duration: 0.55, ease: EASE_OUT }}
            >
              {char}
            </motion.span>
          ) : (
            <span key={i} className="inline-block">
              {char}
            </span>
          )
        )}
      </span>
    </>
  );
}

/**
 * Cursor-triangle mark + CINESTREAM wordmark. Passing a `layoutId` lets it
 * fly between the intro splash and the navbar as one continuous element.
 * `mark` swaps in a custom (e.g. self-drawing) mark; `wordmark` the letters.
 */
export function BrandLogo({ className, layoutId, mark, wordmark, ...rest }) {
  return (
    <motion.span
      layoutId={layoutId}
      className={cn(
        "inline-flex items-center gap-[0.28em] whitespace-nowrap font-extrabold uppercase tracking-[-0.01em] text-accent",
        className,
        // last on purpose: tailwind-merge lets a font-size class (e.g. the
        // splash's text-[clamp(…)]) cancel an earlier leading-*, which gave
        // the splash logo a taller line box than the navbar one
        "leading-none"
      )}
      {...rest}
    >
      {mark ?? <BrandMark className="size-[1.05em]" />}
      <span className="relative">{wordmark ?? <BrandWordmark />}</span>
    </motion.span>
  );
}
