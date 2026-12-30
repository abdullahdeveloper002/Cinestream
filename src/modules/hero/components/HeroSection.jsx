"use client";

import { GridPattern } from "@/shared/components/decor/GridPattern";
import { RevealText } from "@/shared/components/motion/RevealText";
import { Reveal } from "@/shared/components/motion/Reveal";
import { GrowButton } from "@/shared/components/ui/GrowButton";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { useIntro } from "@/modules/intro";
import { SiteHeader } from "@/modules/navbar";
import { HERO_SLIDES } from "../data/heroSlides";
import { CurvedCarousel } from "./CurvedCarousel";

const HEADLINE = [
  { text: "Discover the Series Streaming" },
  { br: true, className: "hidden md:block" },
  { text: "Experience with" },
  { text: "CineStream", className: "font-bold" },
];

/** Seconds after the splash hand-off (cards rise at 0, nav at 0.15). */
const TIMING = { headline: 0.85, subtitle: 1.9, primary: 2.3, secondary: 2.4 };

export function HeroSection() {
  const { revealed } = useIntro();
  const { scrollTo } = useSmoothScroll();

  return (
    <section id="home" className="relative overflow-hidden pb-(--section-space)">
      <GridPattern className="h-[46rem]" />
      <SiteHeader />

      <div className="container-page relative pt-8 text-center md:pt-12">
        <RevealText
          as="h1"
          segments={HEADLINE}
          play={revealed}
          delay={TIMING.headline}
          stagger={0.1}
          className="mx-auto max-w-[15ch] text-display font-light md:max-w-none"
        />

        <Reveal
          as="p"
          play={revealed}
          delay={TIMING.subtitle}
          className="mx-auto mt-5 max-w-[33rem] text-lead font-light italic text-fg/70"
        >
          Our young and expert admins prepare amazing and trend series for you to watch online and priceless
        </Reveal>

        <div className="mt-8 flex items-center justify-center gap-3">
          <GrowButton
            label="Get started"
            play={revealed}
            delay={TIMING.primary}
            onClick={() => scrollTo("#taste")}
            buttonClassName="w-[8.5rem] px-0"
          />
          <GrowButton
            label="Live TV"
            variant="outline"
            play={revealed}
            delay={TIMING.secondary}
            onClick={() => scrollTo("#popular")}
            buttonClassName="w-[8.5rem] px-0"
          />
        </div>
      </div>

      <CurvedCarousel slides={HERO_SLIDES} play={revealed} className="mt-10 md:mt-12" />
    </section>
  );
}
