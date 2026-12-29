"use client";

import { motion } from "framer-motion";
import { VIEWPORT } from "@/shared/lib/motion";

/** Letters appear one after another, like typing (used on pill labels + wordmark). */
export function TypeText({ text, play, delay = 0, stagger = 0.045, className, as = "span" }) {
  const Tag = motion[as];
  const controlled = play !== undefined;

  return (
    <Tag
      aria-label={text}
      className={className}
      initial="hidden"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...(controlled
        ? { animate: play ? "visible" : "hidden" }
        : { whileInView: "visible", viewport: VIEWPORT })}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block whitespace-pre"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.12 } },
          }}
        >
          {char}
        </motion.span>
      ))}
    </Tag>
  );
}
