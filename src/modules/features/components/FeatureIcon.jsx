import { AudioLines, Captions, Gift } from "lucide-react";
import { cn } from "@/shared/lib/cn";

const ICONS = { free: Gift, subtitles: Captions, dubbed: AudioLines };

/** Icon tile: olive/lemon in dark, pale lemon/olive in light (theme tokens). */
export function FeatureIcon({ id, className }) {
  const Icon = ICONS[id] ?? Gift;

  return (
    <span
      aria-hidden
      className={cn(
        "flex size-16 items-center justify-center rounded-[1.25rem] bg-tile text-tile-fg ring-1 ring-inset ring-fg/[0.06] md:size-[4.5rem]",
        className
      )}
    >
      <Icon className="size-7 md:size-8" strokeWidth={1.75} />
    </span>
  );
}
