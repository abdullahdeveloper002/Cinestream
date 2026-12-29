"use client";

import { useRef } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { SPRING } from "@/shared/lib/motion";
import { GrowPill } from "@/shared/components/motion/GrowPill";

/**
 * Monthly / yearly switch. Same language as the category tabs: grows in
 * from a dot, then a lemon capsule glides between the options.
 */
export function BillingToggle({ options, value, onChange }) {
  const refs = useRef([]);

  const onKeyDown = (event, i) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (i + step + options.length) % options.length;
    onChange(options[next].id);
    refs.current[next]?.focus();
  };

  return (
    <LayoutGroup id="billing-toggle">
      <GrowPill delay={0.2} duration={0.6} className="rounded-full border border-fg/[0.06] bg-surface">
        <div role="radiogroup" aria-label="Billing period" className="flex p-1.5">
          {options.map((option, i) => {
            const checked = option.id === value;
            return (
              <button
                key={option.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                onClick={() => onChange(option.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "relative flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-5 text-small font-semibold transition-colors duration-300 sm:px-6",
                  checked ? "text-ink" : "text-fg/60 hover:text-fg"
                )}
              >
                {checked && (
                  <motion.span
                    layoutId="billing-pill"
                    transition={SPRING.snappy}
                    className="absolute inset-0 rounded-full bg-lemon"
                  />
                )}
                <span className="relative">{option.label}</span>
                {option.note ? (
                  <span
                    className={cn(
                      "relative rounded-full px-2 py-0.5 text-caption font-bold transition-colors",
                      checked ? "bg-ink text-lemon" : "bg-accent/15 text-accent"
                    )}
                  >
                    {option.note}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </GrowPill>
    </LayoutGroup>
  );
}
