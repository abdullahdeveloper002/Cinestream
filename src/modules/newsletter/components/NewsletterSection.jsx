"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CurvedSurface } from "@/shared/components/shape/CurvedSurface";
import { RevealText } from "@/shared/components/motion/RevealText";
import { EASE_OUT } from "@/shared/lib/motion";
import { SubscribeForm } from "./SubscribeForm";

const HEADLINE = [
  { text: "Subscribe to our newspaper to stay" },
  { br: true, className: "hidden lg:block" },
  { text: "updated with the latest news." },
];

/** Seconds after the panel enters view (reference timeline). */
const TIMING = { headline: 0.2, copy: 0.75, form: 1.0 };

/**
 * Lemon call-to-action panel with the concave "screen" top edge. The panel
 * rises in, the headline brightens line by line, the copy follows, then the
 * email pill grows open.
 */
export function NewsletterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section id="newsletter" className="relative pt-[clamp(4.25rem,7.5vw,6.75rem)]">
      <div className="container-page">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="mx-auto max-w-[76rem]"
        >
          <CurvedSurface
            radius={44}
            dipTop={20}
            className="bg-lemon px-6 pb-12 pt-14 text-ink sm:px-10 md:px-14 md:pb-16 md:pt-20"
          >
            <RevealText
              as="h2"
              segments={HEADLINE}
              play={inView}
              delay={TIMING.headline}
              stagger={0.045}
              className="max-w-[24ch] text-title font-bold lg:max-w-none"
            />
            <div className="mt-6 grid grid-cols-1 items-center gap-8 md:mt-8 lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-10">
              <RevealText
                as="p"
                text="A film production company that specializes in creating visually stunning and impactful content."
                play={inView}
                delay={TIMING.copy}
                stagger={0.03}
                className="max-w-[31rem] text-lead font-light italic text-ink/80"
              />
              <SubscribeForm play={inView} delay={TIMING.form} />
            </div>
          </CurvedSurface>
        </motion.div>
      </div>
    </section>
  );
}
