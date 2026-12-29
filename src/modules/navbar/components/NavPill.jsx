"use client";

import { LayoutGroup, motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { SPRING } from "@/shared/lib/motion";
import { GrowPill, growEnd } from "@/shared/components/motion/GrowPill";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { NAV_ITEMS } from "../data/navigation";

const SURFACE = "rounded-full border border-fg/[0.07] bg-surface/90";

/**
 * Segmented navigation pill. The dark "active" capsule glides between items
 * (shared layout animation).
 *
 * With `grow`, it enters like the reference: a dark dot → circle → the pill
 * stretches open from its centre, then the labels fade in.
 */
export function NavPill({
  groupId,
  active,
  onSelect,
  play = true,
  grow = false,
  delay = 0.15,
  compact = false,
  className,
}) {
  const { scrollTo } = useSmoothScroll();
  const labelsAt = grow ? growEnd(delay, 0.75) - 0.25 : 0;

  const handleClick = (event, item) => {
    event.preventDefault();
    onSelect?.(item.id);
    scrollTo(item.href === "#home" ? 0 : item.href);
  };

  const list = (
    <ul className={cn("flex items-center", grow ? "p-1.5" : "p-1")}>
      {NAV_ITEMS.map((item, i) => {
        const isActive = item.id === active;
        return (
          <li key={item.id}>
            <a
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={(e) => handleClick(e, item)}
              className={cn(
                "relative flex items-center justify-center rounded-full font-medium transition-colors duration-300",
                compact
                  ? "h-10 px-5 text-small lg:px-7"
                  : "h-11 px-5 text-small lg:h-12 lg:px-9 xl:px-11",
                isActive ? "text-fg" : "text-fg/55 hover:text-fg"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  transition={SPRING.snappy}
                  className="absolute inset-0 rounded-full border border-fg/[0.05] bg-canvas shadow-[0_6px_18px_-8px_rgb(var(--c-shadow))]"
                />
              )}
              <motion.span
                className="relative z-10"
                initial={grow ? { opacity: 0 } : false}
                animate={{ opacity: !grow || play ? 1 : 0 }}
                transition={{ delay: labelsAt + i * 0.07, duration: 0.45 }}
              >
                {item.label}
              </motion.span>
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <LayoutGroup id={groupId}>
      <nav aria-label="Primary" className={className}>
        {grow ? (
          <GrowPill play={play} delay={delay} duration={0.75} className={SURFACE}>
            {list}
          </GrowPill>
        ) : (
          <div className={SURFACE}>{list}</div>
        )}
      </nav>
    </LayoutGroup>
  );
}
