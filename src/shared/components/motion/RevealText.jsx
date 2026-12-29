"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT, VIEWPORT } from "@/shared/lib/motion";

// Matches the reference: each word brightens from transparent → grey → white
// with only a hint of lift; the stagger does the storytelling.
const wordVariants = {
  hidden: { opacity: 0, y: "0.12em", filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

/**
 * Word-by-word fade reveal used for every headline in the page.
 *
 * `segments` lets parts of a sentence carry their own styles, e.g.
 *   [{ text: "Experience with" }, { text: "CineStream", className: "font-bold" }]
 * A segment of `{ br: true }` inserts a line break (optionally responsive).
 *
 * Plays when scrolled into view, unless `play` is passed to drive it manually.
 */
export function RevealText({
  as = "span",
  text,
  segments,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.12,
  play,
  amount = VIEWPORT.amount,
}) {
  const Tag = motion[as];
  const parts = segments ?? [{ text }];
  const label = parts.map((p) => p.text ?? "").join(" ").replace(/\s+/g, " ").trim();
  const tokens = parts.flatMap((part, pi) =>
    part.br
      ? [{ br: true, key: `br-${pi}`, className: part.className }]
      : part.text
          .split(" ")
          .filter(Boolean)
          .map((word, wi) => ({ word, key: `${pi}-${wi}`, className: part.className }))
  );

  const controlled = play !== undefined;
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  return (
    <Tag
      aria-label={label}
      className={className}
      variants={container}
      initial="hidden"
      {...(controlled
        ? { animate: play ? "visible" : "hidden" }
        : { whileInView: "visible", viewport: { once: true, amount } })}
    >
      {tokens.map((token, i) => {
        if (token.br) return <br key={token.key} aria-hidden className={token.className} />;
        return (
          <Fragment key={token.key}>
            <motion.span
              aria-hidden
              variants={wordVariants}
              className={cn("inline-block will-change-[transform,filter]", wordClassName, token.className)}
            >
              {token.word}
            </motion.span>
            {/* a real (collapsible) space so lines wrap and center naturally */}
            {i < tokens.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
