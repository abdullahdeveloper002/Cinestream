"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { SearchOverlay } from "./SearchOverlay";

const noop = () => () => {};
/** true on the client, false during SSR: portals need `document.body`. */
const useIsClient = () => useSyncExternalStore(noop, () => true, () => false);

/**
 * Lemon search disc. Opens the search overlay (portalled to <body>, above
 * everything). Page scroll is locked while it is open, and focus returns
 * to the disc when it closes.
 */
export function SearchButton({ className, buttonClassName = "size-12 md:size-14" }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const isClient = useIsClient();
  const { scrollTo, lock, unlock } = useSmoothScroll();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;
    lock();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const button = buttonRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      unlock();
      button?.focus({ preventScroll: true });
    };
  }, [open, lock, unlock]);

  const select = useCallback(
    (href) => {
      setOpen(false);
      // wait one frame so the scroll lock is released before scrolling
      requestAnimationFrame(() => scrollTo(href === "#home" ? 0 : href));
    },
    [scrollTo]
  );

  return (
    <div className={cn("relative flex items-center", className)}>
      <motion.button
        ref={buttonRef}
        type="button"
        aria-label="Open search"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        whileTap={{ scale: 0.92 }}
        className={cn(
          "bubble flex shrink-0 items-center justify-center rounded-full bg-lemon text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)] [--bubble-size:240%]",
          buttonClassName
        )}
      >
        <Search aria-hidden className="size-5" strokeWidth={2} />
      </motion.button>

      {isClient &&
        createPortal(
          <AnimatePresence>{open && <SearchOverlay key="search" onClose={close} onSelect={select} />}</AnimatePresence>,
          document.body
        )}
    </div>
  );
}
