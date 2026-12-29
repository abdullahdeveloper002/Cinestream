import { useId } from "react";
import { cn } from "@/shared/lib/cn";

/**
 * Faint grid of tall rounded "pill" cells that sits behind headings,
 * faded out with a radial mask (as seen behind the hero + production titles).
 */
export function GridPattern({
  cellWidth = 84,
  cellHeight = 124,
  radius = 40,
  gap = 4,
  strokeOpacity = 0.045,
  mask = "radial-gradient(ellipse 60% 55% at 50% 45%, #000 30%, transparent 75%)",
  className,
}) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 h-full w-full text-fg", className)}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <defs>
        <pattern id={`grid-${id}`} width={cellWidth} height={cellHeight} patternUnits="userSpaceOnUse">
          <rect
            x={gap / 2}
            y={gap / 2}
            width={cellWidth - gap}
            height={cellHeight - gap}
            rx={radius}
            fill="none"
            stroke="currentColor"
            strokeOpacity={strokeOpacity}
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#grid-${id})`} />
    </svg>
  );
}
