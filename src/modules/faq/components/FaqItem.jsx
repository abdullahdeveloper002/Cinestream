"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT, fadeUp } from "@/shared/lib/motion";

/** One accordion row. The answer's height animates open and closed. */
export function FaqItem({ item, open, onToggle }) {
  const buttonId = `faq-q-${item.id}`;
  const panelId = `faq-a-${item.id}`;

  return (
    <motion.li
      variants={fadeUp}
      className={cn(
        "list-none rounded-[1.5rem] border transition-colors duration-500",
        open ? "border-accent/25 bg-surface-2" : "border-fg/[0.06] bg-surface hover:bg-surface-2/70"
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-[1.5rem] px-5 py-5 text-left text-body font-medium sm:px-6 md:py-6 md:text-lead"
        >
          {item.question}
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
              open ? "bg-lemon text-ink" : "bg-fg/[0.07] text-fg"
            )}
          >
            <Plus
              aria-hidden
              className={cn("size-4 transition-transform duration-500 ease-out-expo", open && "rotate-45")}
              strokeWidth={2}
            />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { duration: 0.45, ease: EASE_OUT }, opacity: { duration: 0.3 } }}
            className="overflow-hidden"
          >
            <p className="max-w-[40rem] px-5 pb-6 text-small text-fg/70 sm:px-6 md:text-body">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
