"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { ThemeToggle } from "@/shared/components/ui/ThemeToggle";
import { NAV_ITEMS } from "../data/navigation";

/** Small-screen navigation: burger → floating sheet with staggered links. */
export function MobileMenu({ active, onSelect, className, buttonClassName = "size-12" }) {
  const [open, setOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (event, item) => {
    event.preventDefault();
    setOpen(false);
    onSelect?.(item.id);
    scrollTo(item.href === "#home" ? 0 : item.href);
  };

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "bubble flex items-center justify-center rounded-full border border-fg/[0.08] bg-surface text-fg [--bubble-size:240%]",
          buttonClassName
        )}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-60 origin-top-right rounded-3xl border border-fg/[0.08] bg-surface/95 p-2 shadow-[0_24px_60px_-20px_rgb(var(--c-shadow))] backdrop-blur-xl"
          >
            <ul>
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item)}
                    className={cn(
                      "flex h-12 items-center rounded-2xl px-4 text-body font-medium transition-colors",
                      item.id === active ? "bg-canvas text-fg" : "text-fg/60 hover:bg-fg/[0.04] hover:text-fg"
                    )}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-2 flex items-center justify-between rounded-2xl bg-canvas/60 py-1.5 pl-4 pr-1.5">
              <span className="text-small font-medium text-fg/70">Appearance</span>
              <ThemeToggle className="size-10 md:size-10" />
            </div>
            <a
              href="#newsletter"
              onClick={(e) => go(e, { id: active, href: "#newsletter" })}
              className="bubble mt-2 flex h-12 items-center justify-center rounded-2xl bg-lemon text-body font-semibold text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)]"
            >
              Login
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
