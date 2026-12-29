"use client";

import { useRef } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { SPRING } from "@/shared/lib/motion";
import { GrowPill } from "@/shared/components/motion/GrowPill";

/**
 * Accessible tablist with a lemon pill that glides to the selected tab.
 * Entrance (reference): a lemon dot → circle → the bar stretches open from
 * its centre with the tabs squeezed inside it.
 */
export function CategoryTabs({ categories, active, onChange, panelId }) {
  const refs = useRef([]);

  const handleKeyDown = (event, i) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const nextIndex = (i + step + categories.length) % categories.length;
    onChange(categories[nextIndex].id);
    refs.current[nextIndex]?.focus();
  };

  return (
    <LayoutGroup id="popular-tabs">
      <GrowPill
        mode="fill"
        delay={0.3}
        duration={1}
        outerClassName="mx-auto max-w-[66rem]"
        className="rounded-full border border-fg/[0.06] bg-surface"
      >
        <div role="tablist" aria-label="Show categories" className="grid grid-cols-4 p-1.5">
          {categories.map((category, i) => {
            const isActive = category.id === active;
            return (
              <button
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
                className={cn(
                  "relative h-11 min-w-0 overflow-hidden whitespace-nowrap rounded-full text-small font-semibold transition-colors duration-300 md:h-16 md:text-lead",
                  isActive ? "text-ink" : "text-fg/55 hover:text-fg"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="popular-tab-pill"
                    transition={SPRING.snappy}
                    className="absolute inset-0 rounded-full bg-lemon"
                  />
                )}
                <span className="relative">{category.label}</span>
              </button>
            );
          })}
        </div>
      </GrowPill>
    </LayoutGroup>
  );
}
