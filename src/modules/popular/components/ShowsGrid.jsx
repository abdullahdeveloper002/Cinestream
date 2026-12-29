"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { EASE_OUT } from "@/shared/lib/motion";
import { ScrollRow } from "./ScrollRow";

/**
 * Two poster rows. Cards pop in on a scattered stagger when the grid enters
 * view; afterwards the rows drift in opposite directions with the scroll.
 */
export function ShowsGrid({ shows }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const half = Math.ceil(shows.length / 2);
  const rows = [shows.slice(0, half), shows.slice(half)];

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      exit={{ opacity: 0, filter: "blur(8px)", transition: { duration: 0.25, ease: EASE_OUT } }}
      className="flex flex-col gap-4 md:gap-5"
    >
      {rows.map((row, i) => (
        <ScrollRow key={i} row={i} shows={row} progress={scrollYProgress} />
      ))}
    </motion.div>
  );
}
