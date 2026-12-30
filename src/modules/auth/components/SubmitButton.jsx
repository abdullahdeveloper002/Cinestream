"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LoaderCircle } from "lucide-react";

/** Full-width lemon submit. While `pending` the label swaps for a spinner. */
export function SubmitButton({ pending, children }) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending || undefined}
      className="bubble group flex h-12 short:h-11 w-full items-center justify-center rounded-full bg-lemon text-body font-semibold text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)] [--bubble-size:180%] disabled:cursor-wait"
    >
      <AnimatePresence mode="wait" initial={false}>
        {pending ? (
          <motion.span
            key="pending"
            className="flex items-center gap-2"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <LoaderCircle aria-hidden className="size-5 animate-spin" />
            <span className="sr-only">Please wait</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            className="flex items-center gap-2"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {children}
            <ArrowRight
              aria-hidden
              className="size-[1.1rem] transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
