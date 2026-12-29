"use client";

import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";

/**
 * Colour recipes. Hover is the shared `bubble` fill (see globals.css): each
 * variant only says which colour floods in and what the label turns.
 */
export const BUTTON_VARIANTS = {
  lemon: "bg-lemon text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)]",
  outline: "border border-fg/60 text-fg [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)] hover:border-fg",
  contrast: "bg-fg text-canvas [--bubble-fill:var(--color-lemon)]",
  dark: "border border-fg/[0.08] bg-surface text-fg [--bubble-fill:var(--color-lemon)]",
  ink: "bg-ink text-white [--bubble-fill:#fff]",
};

/** Base classes shared by every pill button (static and grow-in). */
export const BUTTON_BASE = "bubble rounded-full font-semibold";

const SIZES = {
  sm: "h-10 px-5 text-small",
  md: "h-12 px-7 text-small",
  lg: "h-14 px-8 text-body",
};

/**
 * Pill button. Renders an anchor when `href` is provided.
 */
export function Button({ variant = "lemon", size = "md", href, className, children, ...rest }) {
  const Comp = href ? motion.a : motion.button;
  return (
    <Comp
      href={href}
      whileTap={{ scale: 0.96 }}
      className={cn(
        BUTTON_BASE,
        "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap",
        BUTTON_VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...(!href && { type: rest.type ?? "button" })}
      {...rest}
    >
      {children}
    </Comp>
  );
}
