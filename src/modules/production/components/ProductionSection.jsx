"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GridPattern } from "@/shared/components/decor/GridPattern";
import { RevealText } from "@/shared/components/motion/RevealText";
import { GrowButton } from "@/shared/components/ui/GrowButton";
import { VIEWPORT } from "@/shared/lib/motion";
import { MEDIA } from "@/shared/data/media";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { ProductionMedia } from "./ProductionMedia";
import { WaveOutline } from "./WaveOutline";

const TITLE = [{ text: "Video Production" }, { br: true }, { text: "Platform" }];

/**
 * Reference timeline (s after entering view):
 *   0.0  title words brighten one by one while the heading slowly settles
 *        from 1.15× to its final size
 *   0.6  paragraph fades in, word by word
 *   0.75 image rises out of a mask line at its own bottom edge
 *   0.9  "Play Now" grows dot → circle → pill; wave ornament fades in
 */
export function ProductionSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="production" className="section-y relative overflow-hidden">
      <div className="container-page relative grid items-center gap-10 md:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20">
        <div className="relative z-10 min-w-0">
          <GridPattern
            className="-left-16 -top-48 h-[34rem] w-[30rem]"
            mask="radial-gradient(ellipse 70% 60% at 45% 45%, #000 25%, transparent 75%)"
            strokeOpacity={0.06}
          />

          <motion.h2
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0, originY: 0.5 }}
            className="relative text-title font-semibold lg:whitespace-nowrap"
          >
            <RevealText as="span" segments={TITLE} stagger={0.22} className="block" />
          </motion.h2>

          <RevealText
            as="p"
            text="A film production company that specializes in creating visually stunning and impactful content."
            delay={0.6}
            stagger={0.035}
            className="relative mt-5 max-w-[27rem] text-lead text-fg/75 md:mt-6"
          />

          <div className="relative mt-8 flex items-center gap-8 md:mt-10">
            <GrowButton
              label="Play Now"
              icon={ArrowRight}
              variant="contrast"
              delay={0.9}
              onClick={() => scrollTo("#popular")}
              buttonClassName="h-14 px-7"
            />
            <WaveOutline className="hidden sm:block" />
          </div>
        </div>

        <ProductionMedia src={MEDIA.wide.camera} />
      </div>
    </section>
  );
}
