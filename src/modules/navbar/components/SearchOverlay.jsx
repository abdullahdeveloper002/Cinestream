"use client";

import { useId, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Search, TrendingUp, X } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { QUICK_LINKS, SEARCH_INDEX, TRENDING_IDS } from "../data/search";

const MAX_RESULTS = 7;
const TRENDING = TRENDING_IDS.map((id) => SEARCH_INDEX.find((item) => item.id === id)).filter(Boolean);

/**
 * Search panel that drops in below the header over a blurred backdrop.
 * It sits on its own layer, so it never collides with the nav pill or the
 * logo at any screen size. ↑ ↓ move through results, Enter opens, Esc closes.
 * Mounted only while open, so the query resets each time.
 */
export function SearchOverlay({ onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const inputId = useId();
  const listId = useId();

  const q = query.trim().toLowerCase();
  const results = useMemo(
    () => (q ? SEARCH_INDEX.filter((item) => item.title.toLowerCase().includes(q)).slice(0, MAX_RESULTS) : []),
    [q]
  );
  const active = Math.min(highlight, Math.max(results.length - 1, 0));

  const onKeyDown = (event) => {
    if (!results.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setHighlight((active + step + results.length) % results.length);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      onSelect(results[active].href);
    }
  };

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-0 z-[150] bg-canvas/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        onClick={onClose}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Search CineStream"
        className="fixed inset-x-0 top-0 z-[151] px-3 pt-3 sm:px-6 md:pt-6"
        initial={{ opacity: 0, y: -28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.98, transition: { duration: 0.22 } }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <div className="mx-auto max-w-2xl overflow-hidden rounded-card border border-fg/[0.08] bg-surface shadow-[0_40px_90px_-30px_rgb(var(--c-shadow))]">
          {/* input row */}
          <div className="flex items-center gap-3 border-b border-fg/[0.07] py-2 pl-5 pr-2 sm:pl-6">
            <Search aria-hidden className="size-5 shrink-0 text-accent" />
            <label htmlFor={inputId} className="sr-only">
              Search movies and series
            </label>
            <input
              id={inputId}
              autoFocus
              type="search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls={listId}
              aria-activedescendant={results.length ? `${listId}-${active}` : undefined}
              autoComplete="off"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setHighlight(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="Search movies, series, anime…"
              className="h-12 min-w-0 flex-1 bg-transparent text-body text-fg placeholder:text-fg/40 focus:outline-none sm:h-14 sm:text-lead [&::-webkit-search-cancel-button]:hidden"
            />
            <kbd className="hidden rounded-md border border-fg/10 px-1.5 py-0.5 text-caption text-fg/50 sm:block">Esc</kbd>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="bubble flex size-10 shrink-0 items-center justify-center rounded-full bg-fg/[0.06] text-fg [--bubble-size:240%]"
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>

          {/* body */}
          <div data-lenis-prevent className="max-h-[min(60vh,28rem)] overflow-y-auto p-3 sm:p-4">
            {q ? (
              results.length ? (
                <ul id={listId} role="listbox" aria-label="Results">
                  {results.map((item, i) => (
                    <li key={item.id} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                      <button
                        type="button"
                        onMouseEnter={() => setHighlight(i)}
                        onClick={() => onSelect(item.href)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors duration-200",
                          i === active ? "bg-fg/[0.06]" : "hover:bg-fg/[0.04]"
                        )}
                      >
                        <span className="min-w-0 flex-1 truncate text-body font-medium">{item.title}</span>
                        <span className="rounded-full bg-accent/12 px-2.5 py-0.5 text-caption font-semibold text-accent">
                          {item.kind}
                        </span>
                        <ArrowUpRight aria-hidden className="size-4 shrink-0 text-fg/40" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-8 text-center text-small text-fg/55">
                  No titles match “{query.trim()}”. Try another name.
                </p>
              )
            ) : (
              <div className="space-y-5 p-1">
                <div>
                  <p className="flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.12em] text-fg/50">
                    <TrendingUp aria-hidden className="size-3.5" /> Trending now
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {TRENDING.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => onSelect(item.href)}
                          className="bubble rounded-full border border-fg/[0.08] px-4 py-2 text-small font-medium text-fg [--bubble-size:180%]"
                        >
                          {item.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-caption font-semibold uppercase tracking-[0.12em] text-fg/50">Jump to</p>
                  <ul className="mt-2">
                    {QUICK_LINKS.map((link) => (
                      <li key={link.href}>
                        <button
                          type="button"
                          onClick={() => onSelect(link.href)}
                          className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-body text-fg/80 transition-colors duration-200 hover:bg-fg/[0.04] hover:text-fg"
                        >
                          {link.label}
                          <ArrowUpRight aria-hidden className="size-4 text-fg/40" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
