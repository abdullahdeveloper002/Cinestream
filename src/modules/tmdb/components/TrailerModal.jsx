"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EASE_OUT } from "@/shared/lib/motion";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";

/**
 * Official trailer in a dialog. The YouTube embed uses the no-cookie host
 * and only mounts while open, so nothing loads until someone asks for it.
 */
export function TrailerModal({ trailer, title, open, onClose }) {
  const { lock, unlock } = useSmoothScroll();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    lock();
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlock();
      previous?.focus?.();
    };
  }, [open, onClose, lock, unlock]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && trailer ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} trailer`}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close trailer"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/85 backdrop-blur-sm"
          />
          <motion.div
            className="relative w-full max-w-5xl"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <div className="mb-3 flex items-center justify-between gap-4 text-white">
              <p className="min-w-0 truncate text-body font-semibold">
                {title}
                <span className="ml-2 font-normal text-white/55">
                  {trailer.name ?? "Trailer"}
                </span>
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close trailer"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1&rel=0&modestbranding=1`}
                title={`${title} trailer`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="size-full"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
