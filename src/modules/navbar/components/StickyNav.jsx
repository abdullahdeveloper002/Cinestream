"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { BrandLogo } from "@/shared/components/brand/BrandLogo";
import { EASE_OUT } from "@/shared/lib/motion";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { NavPill } from "./NavPill";
import { ThemeToggle } from "@/shared/components/ui/ThemeToggle";
import { SearchButton } from "./SearchButton";
import { MobileMenu } from "./MobileMenu";

const SHOW_AFTER = 720;

/**
 * Compact glass bar that slides in once the in-flow header has scrolled away,
 * so navigation stays one tap away on a long landing page.
 */
export function StickyNav({ active, onSelect }) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > SHOW_AFTER));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -96, opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="fixed inset-x-0 top-3 z-50 px-3"
        >
          <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-4 rounded-full border border-fg/[0.07] bg-canvas/90 py-1.5 pl-5 pr-1.5 shadow-[0_20px_60px_-20px_rgb(var(--c-shadow))] backdrop-blur-xl md:pl-6">
            <a
              href="#home"
              aria-label="Back to top"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(0);
              }}
              className="text-lg"
            >
              <BrandLogo />
            </a>
            <NavPill
              groupId="nav-sticky"
              active={active}
              onSelect={onSelect}
              compact
              className="hidden md:block"
            />
            <div className="flex items-center gap-2">
              <SearchButton buttonClassName="size-11 md:size-11" />
              <ThemeToggle className="hidden size-11 md:flex md:size-11" />
              <MobileMenu active={active} onSelect={onSelect} className="md:hidden" buttonClassName="size-11" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
