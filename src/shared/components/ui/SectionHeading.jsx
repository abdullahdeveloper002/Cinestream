import { cn } from "@/shared/lib/cn";
import { RevealText } from "@/shared/components/motion/RevealText";
import { Reveal } from "@/shared/components/motion/Reveal";

/** Type scale shared by every section title, so headings never drift apart. */
export const SECTION_TITLE_CLASS =
  "text-balance text-title font-semibold";

/**
 * Section title + supporting line, both revealed on scroll.
 * `align="left"` is for split layouts (devices, FAQ).
 */
export function SectionHeading({ title, segments, subtitle, subtitleClassName, align = "center", className }) {
  const left = align === "left";

  return (
    <div className={cn(left ? "text-left" : "text-center", className)}>
      <RevealText as="h2" text={title} segments={segments} stagger={0.18} className={SECTION_TITLE_CLASS} />
      {subtitle ? (
        <Reveal
          as="p"
          delay={0.4}
          className={cn(
            "mt-4 max-w-[36rem] text-balance text-lead font-light text-fg/70 md:mt-5",
            !left && "mx-auto",
            subtitleClassName
          )}
        >
          {subtitle}
        </Reveal>
      ) : null}
    </div>
  );
}
