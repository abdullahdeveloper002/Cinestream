"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/cn";

/**
 * A titled horizontal row. Scrolls natively (touch, trackpad, Shift+wheel)
 * with snap points; on larger screens two arrow buttons page it by ~80% of
 * its width and grey out at either end.
 */
export function Rail({ id, title, caption, action, children, className }) {
  const scroller = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return undefined;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  const page = (dir) => {
    const el = scroller.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-24", className)}
    >
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 id={`${id}-title`} className="text-heading font-semibold">
            {title}
          </h2>
          {caption ? (
            <p className="mt-1 text-small text-fg/50">{caption}</p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          {action}
          <div className="hidden gap-2 sm:flex">
            <ArrowButton
              label={`Previous ${title}`}
              disabled={edges.start}
              onClick={() => page(-1)}
            >
              <ChevronLeft aria-hidden className="size-4" />
            </ArrowButton>
            <ArrowButton
              label={`Next ${title}`}
              disabled={edges.end}
              onClick={() => page(1)}
            >
              <ChevronRight aria-hidden className="size-4" />
            </ArrowButton>
          </div>
        </div>
      </div>

      <div
        ref={scroller}
        onScroll={measure}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {children}
      </div>
    </section>
  );
}

function ArrowButton({ label, disabled, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-9 items-center justify-center rounded-full border border-fg/[0.1] text-fg/70 transition-colors hover:border-fg/25 hover:text-fg disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}
