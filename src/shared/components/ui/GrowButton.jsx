"use client";

import { cn } from "@/shared/lib/cn";
import { GrowPill, growEnd } from "@/shared/components/motion/GrowPill";
import { TypeText } from "@/shared/components/motion/TypeText";
import { BUTTON_BASE, BUTTON_VARIANTS } from "./Button";

/**
 * Pill button with the reference entrance: dot → circle → full pill,
 * then its label types itself in.
 */
export function GrowButton({
  label,
  icon: Icon,
  variant = "lemon",
  play,
  delay = 0,
  duration = 0.6,
  className,
  buttonClassName,
  ...rest
}) {
  const labelDelay = growEnd(delay, duration) - duration * 0.45;

  return (
    <GrowPill
      play={play}
      delay={delay}
      duration={duration}
      className={cn(BUTTON_BASE, BUTTON_VARIANTS[variant], className)}
    >
      <button
        type="button"
        className={cn(
          "flex h-[3.25rem] items-center justify-center gap-2 whitespace-nowrap px-8 text-small focus-visible:outline-none",
          buttonClassName
        )}
        {...rest}
      >
        <TypeText text={label} play={play} delay={labelDelay} />
        {Icon ? <Icon aria-hidden className="size-4" strokeWidth={2} /> : null}
      </button>
    </GrowPill>
  );
}
