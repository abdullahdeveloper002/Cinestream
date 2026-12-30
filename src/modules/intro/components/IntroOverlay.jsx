"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo, BrandWordmark } from "@/shared/components/brand/BrandLogo";
import { BrandMark } from "@/shared/components/brand/BrandMark";
import { EASE_OUT } from "@/shared/lib/motion";
import { useIntro } from "../context/IntroContext";

export const BRAND_LAYOUT_ID = "brand-logo";

/** Splash timeline (seconds), mirrored from the reference video. */
const SPLASH = {
  markAt: 0.25, // cursor triangle traces itself in
  lettersAt: 0.6, // then the letters rise one by one
  letterStagger: 0.055,
};

/**
 * Full-screen splash. The cursor mark draws itself and the letters rise out
 * of a baseline mask; the logo then holds still at one size (no in-place
 * shrink) until it is handed to the navbar through a shared `layoutId` and
 * glides to the top-left corner.
 */
export function IntroOverlay() {
  const { stage } = useIntro();
  const splash = stage === "splash";

  return (
    <>
      <AnimatePresence>
        {splash && (
          <motion.div
            key="intro-backdrop"
            aria-hidden
            className="fixed inset-0 z-[90] bg-canvas"
            exit={{ opacity: 0, transition: { duration: 0.6, ease: EASE_OUT } }}
          />
        )}
      </AnimatePresence>

      {splash && (
        <div className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center">
          <BrandLogo
            layoutId={BRAND_LAYOUT_ID}
            className="text-[clamp(1.75rem,5vw,4rem)]"
            mark={<BrandMark draw delay={SPLASH.markAt} className="size-[1.05em]" />}
            wordmark={<BrandWordmark rise delay={SPLASH.lettersAt} stagger={SPLASH.letterStagger} />}
          />
        </div>
      )}
    </>
  );
}
