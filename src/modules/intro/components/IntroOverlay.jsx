"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/shared/components/brand/BrandLogo";
import { BrandMark } from "@/shared/components/brand/BrandMark";
import { siteConfig } from "@/shared/config/site";
import { EASE_IN_OUT, EASE_OUT } from "@/shared/lib/motion";
import { useIntro } from "../context/IntroContext";

export const BRAND_LAYOUT_ID = "brand-logo";

/** Splash timeline (seconds), mirrored from the reference video. */
const SPLASH = {
  markAt: 0.25, // cursor triangle traces itself in
  lettersAt: 0.6, // then the letters rise one by one
  letterStagger: 0.055,
  shrinkAt: 1.4, // logo settles smaller in place before flying
};

/**
 * Full-screen splash. The cursor mark draws itself, letters rise out of a
 * baseline mask, the logo shrinks in place, then it is handed to the navbar
 * through a shared `layoutId` so it physically glides to the top-left corner.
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
            className="text-[clamp(2.25rem,7vw,5.5rem)]"
            mark={<BrandMark draw delay={SPLASH.markAt} className="size-[1.05em]" />}
            initial={{ scale: 1 }}
            animate={{ scale: 0.72 }}
            transition={{ delay: SPLASH.shrinkAt, duration: 0.55, ease: EASE_IN_OUT }}
          >
            <span aria-hidden className="flex overflow-hidden pb-[0.06em]">
              {siteConfig.wordmark.split("").map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    delay: SPLASH.lettersAt + i * SPLASH.letterStagger,
                    duration: 0.55,
                    ease: EASE_OUT,
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </BrandLogo>
        </div>
      )}
    </>
  );
}
