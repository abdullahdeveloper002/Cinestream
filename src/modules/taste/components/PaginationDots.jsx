"use client";

import { motion } from "framer-motion";
import { SPRING } from "@/shared/lib/motion";

/** Dots where the active one stretches into a pill. */
export function PaginationDots({ count, active, onSelect, labels = [] }) {
  return (
    <div className="flex items-center" role="tablist" aria-label="Choose title">
      {Array.from({ length: count }, (_, i) => {
        const isActive = i === active;
        return (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={labels[i] ?? `Item ${i + 1}`}
            onClick={() => onSelect(i)}
            className="group flex h-6 items-center px-[7px]"
          >
            <motion.span
              animate={{ width: isActive ? 80 : 10 }}
              transition={SPRING.snappy}
              className={
                isActive
                  ? "block h-2.5 rounded-full bg-fg"
                  : "block h-2.5 rounded-full bg-fg/25 transition-colors group-hover:bg-fg/50"
              }
            />
          </button>
        );
      })}
    </div>
  );
}
