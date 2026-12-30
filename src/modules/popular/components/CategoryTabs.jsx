"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { GrowPill } from "@/shared/components/motion/GrowPill";

/**
 * Accessible tablist with a lemon pill that glides to the selected tab.
 * Entrance (reference): a lemon dot → circle → the bar stretches open from
 * its centre with the tabs squeezed inside it.
 */

/**
 * Soft, slightly weighted glide with no overshoot. The pill is one element
 * that only moves on the x axis (a pure GPU transform), so it never
 * re-measures layout or distorts its rounded ends mid-flight.
 */
const PILL_SPRING = { type: "spring", stiffness: 190, damping: 26, mass: 1 };
export function CategoryTabs({ categories, active, onChange, panelId }) {
  const refs = useRef([]);
  const activeIndex = categories.findIndex((c) => c.id === active);

  const handleKeyDown = (event, i) => {
    const step =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const nextIndex = (i + step + categories.length) % categories.length;
    onChange(categories[nextIndex].id);
    refs.current[nextIndex]?.focus();
  };

  return (
    <GrowPill
      mode="fill"
      delay={0.3}
      duration={1}
      outerClassName="mx-auto max-w-[66rem]"
      className="rounded-full border border-fg/[0.06] bg-surface"
    >
      <div
        role="tablist"
        aria-label="Show categories"
        className="relative grid grid-cols-4 p-1.5"
      >
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-1.5 left-1.5 rounded-full bg-lemon will-change-transform"
          style={{ width: `calc((100% - 0.75rem) / ${categories.length})` }}
          initial={false}
          animate={{ x: `${Math.max(activeIndex, 0) * 100}%` }}
          transition={PILL_SPRING}
        />
        {categories.map((category, i) => {
          const isActive = category.id === active;
          return (
            <motion.button
              key={category.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`tab-${category.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(category.id)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              whileTap={{ scale: 0.97 }}
              className={cn(
                "relative z-10 h-11 min-w-0 overflow-hidden whitespace-nowrap rounded-full text-caption font-semibold min-[400px]:text-small transition-colors duration-700 ease-out-expo md:h-16 md:text-lead",
                isActive ? "text-ink" : "text-fg/55 hover:text-fg",
              )}
            >
              <span className="relative">{category.label}</span>
            </motion.button>
          );
        })}
      </div>
    </GrowPill>
  );
}
