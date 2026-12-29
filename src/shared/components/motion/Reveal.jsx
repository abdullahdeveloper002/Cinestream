"use client";

import { motion } from "framer-motion";
import { fadeUp, VIEWPORT } from "@/shared/lib/motion";

/** Generic fade/rise-on-scroll wrapper. */
export function Reveal({ as = "div", delay = 0, variants = fadeUp, amount = VIEWPORT.amount, play, children, ...rest }) {
  const Tag = motion[as];
  const controlled = play !== undefined;

  return (
    <Tag
      variants={variants}
      custom={delay}
      initial="hidden"
      {...(controlled
        ? { animate: play ? "visible" : "hidden" }
        : { whileInView: "visible", viewport: { once: true, amount } })}
      {...rest}
    >
      {children}
    </Tag>
  );
}
