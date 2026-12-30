"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ArrowDownUp,
  ArrowRight,
  Check,
  ChevronDown,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { useDashboard } from "../context/DashboardContext";
import { useDismiss } from "../hooks/useDismiss";

/** Page title block: breadcrumb-style eyebrow, h1, one line of context, actions. */
export function PageHeader({ eyebrow, icon: Icon, title, description, children }) {
  return (
    <header className="mb-8 mt-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 lg:mb-10">
      <div className="min-w-0">
        {eyebrow ? (
          <p className="flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.16em] text-fg/45">
            {Icon ? (
              <span className="flex size-6 items-center justify-center rounded-lg bg-lemon text-ink">
                <Icon aria-hidden className="size-3.5" strokeWidth={2.2} />
              </span>
            ) : null}
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em]">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 max-w-xl text-body text-fg/55">{description}</p>
        ) : null}
      </div>
      {children ? (
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      ) : null}
    </header>
  );
}

/** Small read-only fact next to a page title ("10 titles"). */
export function StatChip({ children }) {
  return (
    <span className="flex h-9 items-center gap-1.5 rounded-full border border-fg/[0.08] bg-surface px-3.5 text-small font-medium text-fg/70">
      {children}
    </span>
  );
}

/** "See all" link for a row or panel header. */
export function SeeAll({ href, label = "See all", className }) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-9 shrink-0 items-center gap-1 rounded-full px-3 text-small font-medium text-fg/60 transition-colors hover:bg-fg/[0.05] hover:text-fg",
        className,
      )}
    >
      {label}
      <ArrowRight
        aria-hidden
        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

/** Pill tabs with a sliding lemon indicator. */
export function Segmented({ label, options, value, onChange, layoutId, className }) {
  return (
    <LayoutGroup id={layoutId}>
      <div
        role="tablist"
        aria-label={label}
        className={cn(
          "no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-fg/[0.08] bg-surface p-1",
          className,
        )}
      >
        {options.map((o) => {
          const active = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(o.id)}
              className={cn(
                "relative h-9 shrink-0 rounded-full px-4 text-small font-medium transition-colors duration-300",
                active ? "text-ink" : "text-fg/60 hover:text-fg",
              )}
            >
              {active ? (
                <motion.span
                  layoutId={`${layoutId}-pill`}
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-lemon"
                />
              ) : null}
              <span className="relative">{o.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

/** A row of toggle chips (genres). Scrolls sideways when it runs out of room. */
export function ChipRow({ label, options, value, onChange }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 md:mx-0 md:flex-wrap md:px-0"
    >
      {options.map((o) => {
        const active = o === value;
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o)}
            className={cn(
              "h-9 shrink-0 rounded-full border px-4 text-small font-medium transition-colors duration-300",
              active
                ? "border-fg bg-fg text-canvas"
                : "border-fg/[0.1] text-fg/65 hover:border-fg/25 hover:text-fg",
            )}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

/** Inline filter box (filters the page, unlike the top bar's global search). */
export function FilterField({ value, onChange, placeholder, className }) {
  const id = useId();
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg/40"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="h-11 w-full rounded-full border border-fg/[0.08] bg-surface pl-10 pr-10 text-small text-fg outline-none transition-colors placeholder:text-fg/40 hover:border-fg/[0.16] focus:border-fg/30 [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear filter"
          className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-fg/50 transition-colors hover:bg-fg/[0.06] hover:text-fg"
        >
          <X aria-hidden className="size-4" />
        </button>
      ) : null}
    </div>
  );
}

const MENU_WIDTH = 208; // matches the menu's min-w-[13rem]

/**
 * Custom dropdown (listbox pattern): pill trigger, animated menu, check on
 * the chosen option. Keyboard: arrows / Home / End move, Enter or Space
 * picks, Escape closes and returns focus to the trigger, typing a letter
 * jumps to the first option that starts with it.
 */
export function SortSelect({ value, onChange, options, label = "Sort by" }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  // the menu opens rightwards when there is no room to its left (phones)
  const [alignLeft, setAlignLeft] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const id = useId();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.id === value),
  );
  const current = options[selectedIndex];

  const openMenu = (index = selectedIndex) => {
    const r = buttonRef.current?.getBoundingClientRect();
    setAlignLeft(!!r && r.right - MENU_WIDTH < 8);
    setActive(index);
    setOpen(true);
  };

  useEffect(() => {
    if (open) listRef.current?.focus({ preventScroll: true });
  }, [open]);

  const pick = (index) => {
    onChange(options[index].id);
    setOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  };

  const onListKey = (e) => {
    const last = options.length - 1;
    const keys = {
      ArrowDown: () => setActive((i) => (i >= last ? 0 : i + 1)),
      ArrowUp: () => setActive((i) => (i <= 0 ? last : i - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => pick(active),
      " ": () => pick(active),
      Escape: () => {
        setOpen(false);
        buttonRef.current?.focus({ preventScroll: true });
      },
      Tab: () => setOpen(false),
    };
    if (keys[e.key]) {
      if (e.key !== "Tab") e.preventDefault();
      keys[e.key]();
      return;
    }
    if (e.key.length === 1) {
      const hit = options.findIndex((o) =>
        o.label.toLowerCase().startsWith(e.key.toLowerCase()),
      );
      if (hit >= 0) setActive(hit);
    }
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-label={`${label}: ${current.label}`}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openMenu();
          }
        }}
        className={cn(
          "flex h-11 items-center gap-2 rounded-full border bg-surface pl-4 pr-3.5 text-small font-medium text-fg transition-colors",
          open
            ? "border-fg/30"
            : "border-fg/[0.08] hover:border-fg/[0.16]",
        )}
      >
        <ArrowDownUp aria-hidden className="size-4 text-fg/45" />
        <span className="whitespace-nowrap">{current.label}</span>
        <ChevronDown
          aria-hidden
          className={cn(
            "size-4 text-fg/45 transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            ref={listRef}
            id={`${id}-list`}
            role="listbox"
            tabIndex={-1}
            aria-label={label}
            aria-activedescendant={`${id}-opt-${active}`}
            onKeyDown={onListKey}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className={cn(
              "absolute top-[calc(100%+0.5rem)] z-30 min-w-[13rem] rounded-2xl border border-fg/[0.08] bg-surface p-1.5 shadow-[0_24px_60px_-20px_rgb(var(--c-shadow))] outline-none",
              alignLeft ? "left-0 origin-top-left" : "right-0 origin-top-right",
            )}
          >
            <li
              aria-hidden
              className="px-2.5 pb-1.5 pt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-fg/35"
            >
              {label}
            </li>
            {options.map((o, i) => {
              const selected = i === selectedIndex;
              return (
                <li
                  key={o.id}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => pick(i)}
                  className={cn(
                    "flex h-9 cursor-pointer items-center gap-3 rounded-lg px-2.5 text-small transition-colors",
                    i === active ? "bg-fg/[0.06] text-fg" : "text-fg/70",
                    selected && "font-semibold text-fg",
                  )}
                >
                  <span className="flex-1 whitespace-nowrap">{o.label}</span>
                  <Check
                    aria-hidden
                    className={cn(
                      "size-4 text-accent transition-opacity",
                      selected ? "opacity-100" : "opacity-0",
                    )}
                  />
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const VIEW_OPTIONS = [
  { id: "grid", label: "Grid view", icon: LayoutGrid },
  { id: "list", label: "List view", icon: List },
];

/** Grid / list switch. The choice is shared by every collection on the dashboard. */
export function ViewToggle({ className }) {
  const { view, setView } = useDashboard();
  const groupId = useId();
  return (
    <LayoutGroup id={`view-${groupId}`}>
      <div
        role="group"
        aria-label="Layout"
        className={cn(
          "flex h-11 shrink-0 items-center gap-1 rounded-full border border-fg/[0.08] bg-surface p-1",
          className,
        )}
      >
        {VIEW_OPTIONS.map((o) => {
          const active = o.id === view;
          const Icon = o.icon;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              aria-label={o.label}
              title={o.label}
              onClick={() => setView(o.id)}
              className={cn(
                "relative flex h-full w-10 items-center justify-center rounded-full transition-colors duration-300",
                active ? "text-ink" : "text-fg/55 hover:text-fg",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="view-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-lemon"
                />
              ) : null}
              <Icon aria-hidden className="relative size-4" />
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

/** Dashed placeholder for an empty list or a filter with no results. */
export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-fg/[0.12] px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-surface text-accent">
        <Icon aria-hidden className="size-5" />
      </span>
      <p className="mt-4 text-body font-semibold">{title}</p>
      <p className="mt-1 max-w-xs text-small text-fg/55">{text}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export const lemonButton =
  "bubble inline-flex h-10 items-center justify-center gap-2 rounded-full bg-lemon px-5 text-small font-semibold text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)]";

/** One-column list of horizontal title rows. */
export const rowList = "grid grid-cols-[minmax(0,1fr)] gap-2.5";

/** Responsive poster grid: column count follows the space the sidebar leaves. */
export const posterGrid =
  "grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-x-4 gap-y-7 sm:grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(11.5rem,1fr))]";
