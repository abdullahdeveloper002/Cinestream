"use client";

import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { siteConfig } from "@/shared/config/site";
import { BrandMark } from "./BrandMark";

/**
 * Cursor-triangle mark + CINESTREAM wordmark. Passing a `layoutId` lets it
 * fly between the intro splash and the navbar as one continuous element.
 * `mark` swaps in a custom (e.g. self-drawing) mark; `children` the wordmark.
 */
export function BrandLogo({ className, layoutId, mark, children, ...rest }) {
  return (
    <motion.span
      layoutId={layoutId}
      className={cn(
        "inline-flex items-center gap-[0.28em] whitespace-nowrap font-extrabold uppercase leading-none tracking-[-0.01em] text-accent",
        className
      )}
      {...rest}
    >
      {mark ?? <BrandMark className="size-[1.05em]" />}
      <span>{children ?? siteConfig.wordmark}</span>
    </motion.span>
  );
}
