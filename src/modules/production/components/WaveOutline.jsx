"use client";

import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";

/*
 * Two offset rows of interlocking loops — the outlined "chain" ornament
 * beside the Play button. It fades in, then drifts gently so the section
 * never feels static.
 */
const LOOPS = [
  { cx: 34, cy: 30 },
  { cx: 82, cy: 30 },
  { cx: 130, cy: 30 },
  { cx: 34, cy: 50 },
  { cx: 82, cy: 50 },
  { cx: 130, cy: 50 },
];

export function WaveOutline({ className }) {
  return (
    <motion.div
      aria-hidden
      className={cn("text-fg/70", className)}
      animate={{ x: [0, 6, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
    <motion.svg
      viewBox="0 0 164 80"
      fill="none"
      className="h-20 w-[10.5rem]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
    >
      {LOOPS.map((loop, i) => (
        <motion.ellipse
          key={i}
          cx={loop.cx}
          cy={loop.cy}
          rx="30"
          ry="20"
          stroke="currentColor"
          strokeWidth="1.1"
          // reference: the ornament simply fades in beside the Play pill
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.8, ease: EASE_OUT, delay: 0.9 + i * 0.04 } },
          }}
        />
      ))}
    </motion.svg>
    </motion.div>
  );
}
