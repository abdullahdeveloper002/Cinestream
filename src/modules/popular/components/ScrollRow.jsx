"use client";

import { motion, useReducedMotion, useTransform } from "framer-motion";
import { ShowCard } from "./ShowCard";

/** Deterministic "scattered" pop-in order, so cards don't appear left→right. */
const scatter = (i, row) => (((i * 7 + row * 4) % 11) * 0.07);

/** Featured (bright) posters: a fixed rhythm, as in the reference. */
const isLit = (i, row) => (i + row) % 3 === 1;

/**
 * One poster row, centred and wider than the viewport. It drifts sideways
 * as the page scrolls (rows move in opposite directions), driven by the
 * section's scroll progress.
 */
export function ScrollRow({ shows, row, progress, distance = 10 }) {
  const reduceMotion = useReducedMotion();
  const from = reduceMotion ? 0 : row === 0 ? -distance : distance;
  const x = useTransform(progress, [0, 1], [`${from}%`, `${-from}%`]);

  return (
    <div className="group/row relative overflow-hidden py-1">
      <motion.div
        style={{ x }}
        variants={{ hidden: {}, visible: {} }}
        className="relative left-1/2 flex w-max -translate-x-1/2 gap-4 md:gap-5"
      >
        {shows.map((show, i) => (
          <ShowCard key={show.id} show={show} lit={isLit(i, row)} delay={0.15 + scatter(i, row)} />
        ))}
      </motion.div>
    </div>
  );
}
