"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { setTheme } from "@/shared/lib/theme";
import { useTheme } from "@/shared/hooks/useTheme";

const REVEAL_MS = 650;

/**
 * Theme switching logic, shared by the round toggle and the full-width
 * "Appearance" row in the mobile menu. Where the View Transitions API
 * exists, the new theme spreads out as a circle from `origin` (defaults to
 * the clicked element); elsewhere it swaps instantly.
 */
export function useThemeToggle() {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  const toggle = (event, origin) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      setTheme(next);
      return;
    }

    const rect = (origin ?? event.currentTarget).getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => setTheme(next));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: REVEAL_MS, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  return { theme, next, toggle };
}

/** Moon ↔ sun icon that spins as the theme changes. */
export function ThemeIcon({ theme, className = "size-5" }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={theme}
        initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="flex"
      >
        {theme === "dark" ? <Moon aria-hidden className={className} /> : <Sun aria-hidden className={className} />}
      </motion.span>
    </AnimatePresence>
  );
}

/** Round light / dark switch. */
export function ThemeToggle({ className }) {
  const { theme, next, toggle } = useThemeToggle();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        "bubble flex shrink-0 items-center justify-center rounded-full border border-fg/[0.08] bg-surface text-fg [--bubble-size:240%]",
        "size-12 md:size-14",
        className
      )}
    >
      <ThemeIcon theme={theme} />
    </button>
  );
}
