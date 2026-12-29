"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, Flame, Search, SearchX, X } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { QUICK_LINKS, SEARCH_INDEX, SEARCH_SCOPES, TRENDING_IDS } from "../data/search";

const MAX_RESULTS = 8;
const TRENDING = TRENDING_IDS.map((id) => SEARCH_INDEX.find((item) => item.id === id)).filter(Boolean);

const matches = (item, q) =>
  !q || [item.title, item.genre, item.kind].some((field) => field.toLowerCase().includes(q));

/** Bolds the part of the title that matches the query. */
function Highlight({ text, query }) {
  const at = query ? text.toLowerCase().indexOf(query) : -1;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-transparent font-semibold text-accent">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  );
}

function SectionLabel({ icon: Icon, children, aside }) {
  return (
    <div className="flex items-center justify-between px-2">
      <p className="flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-fg/45">
        {Icon ? <Icon aria-hidden className="size-3.5 text-accent" /> : null}
        {children}
      </p>
      {aside ? <span className="text-caption text-fg/40">{aside}</span> : null}
    </div>
  );
}

function Kbd({ children }) {
  return (
    <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-fg/10 bg-fg/[0.04] px-1.5 font-sans text-[0.7rem] font-medium text-fg/60">
      {children}
    </kbd>
  );
}

/**
 * Command-palette style search. Full screen on phones, a floating panel on
 * larger screens. Scope chips filter by type, ↑ ↓ move through results,
 * Enter opens, Esc closes. Mounted only while open, so it resets each time.
 */
export function SearchOverlay({ onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState(SEARCH_SCOPES[0].id);
  const [highlight, setHighlight] = useState(0);
  const inputId = useId();
  const listId = useId();

  const q = query.trim().toLowerCase();
  const kinds = SEARCH_SCOPES.find((s) => s.id === scope)?.kinds;
  const browsing = Boolean(q) || Boolean(kinds);

  const results = useMemo(
    () =>
      browsing
        ? SEARCH_INDEX.filter((item) => (!kinds || kinds.includes(item.kind)) && matches(item, q)).slice(0, MAX_RESULTS)
        : [],
    [browsing, kinds, q]
  );
  const active = Math.min(highlight, Math.max(results.length - 1, 0));

  const move = (step) => {
    const nextIndex = (active + step + results.length) % results.length;
    setHighlight(nextIndex);
    requestAnimationFrame(() =>
      document.getElementById(`${listId}-${nextIndex}`)?.scrollIntoView({ block: "nearest" })
    );
  };

  const onKeyDown = (event) => {
    if (!results.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      move(event.key === "ArrowDown" ? 1 : -1);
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
        className="fixed inset-0 z-[150] bg-black/55 backdrop-blur-md"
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
        className="pointer-events-none fixed inset-0 z-[151] flex justify-center sm:px-6 sm:pt-[9vh]"
        initial={{ opacity: 0, y: -20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98, transition: { duration: 0.2 } }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
      >
        <div className="pointer-events-auto flex h-dvh w-full flex-col sm:self-start overflow-hidden bg-surface sm:h-auto sm:max-h-[min(80vh,42rem)] sm:max-w-[42rem] sm:rounded-[1.75rem] sm:border sm:border-fg/[0.08] sm:shadow-[0_50px_120px_-30px_rgb(var(--c-shadow))]">
          {/* ── input ─────────────────────────────────────────── */}
          <div className="flex items-center gap-2 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:gap-3 sm:px-5 sm:pt-5">
            <div className="group flex h-14 min-w-0 flex-1 items-center gap-3 rounded-2xl border border-fg/[0.08] bg-canvas pl-4 pr-2 transition-[border-color,box-shadow] duration-300 focus-within:border-accent/50 focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-accent)_14%,transparent)]">
              <Search
                aria-hidden
                className="size-5 shrink-0 text-fg/40 transition-colors duration-300 group-focus-within:text-accent"
              />
              <label htmlFor={inputId} className="sr-only">
                Search movies, series and anime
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
                spellCheck={false}
                enterKeyHint="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlight(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Titles, genres, anime…"
                className="h-full min-w-0 flex-1 bg-transparent text-body text-fg placeholder:text-fg/35 focus:outline-none sm:text-lead [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    document.getElementById(inputId)?.focus();
                  }}
                  aria-label="Clear search"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-fg/[0.07] text-fg/70 hover:bg-fg/[0.12] hover:text-fg"
                >
                  <X aria-hidden className="size-3.5" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="hidden h-8 shrink-0 items-center rounded-lg border border-fg/10 px-2 text-caption font-medium text-fg/50 hover:border-fg/20 hover:text-fg sm:flex"
              >
                Esc
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="h-14 shrink-0 px-2 text-small font-medium text-fg/70 hover:text-fg sm:hidden"
            >
              Cancel
            </button>
          </div>

          {/* ── scope chips ───────────────────────────────────── */}
          <div role="radiogroup" aria-label="Filter by type" className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-4 pt-3 sm:px-5">
            {SEARCH_SCOPES.map((s) => {
              const selected = s.id === scope;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setScope(s.id);
                    setHighlight(0);
                  }}
                  className={cn(
                    "relative h-9 shrink-0 rounded-full px-4 text-small font-medium transition-colors duration-300",
                    selected ? "text-ink" : "text-fg/65 hover:text-fg"
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="search-scope"
                      className="absolute inset-0 rounded-full bg-lemon"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full bg-fg/[0.05]" />
                  )}
                  <span className="relative">{s.label}</span>
                </button>
              );
            })}
          </div>

          {/* ── body ──────────────────────────────────────────── */}
          <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto border-t border-fg/[0.06] px-2 py-4 sm:px-3">
            {browsing ? (
              results.length ? (
                <>
                  <SectionLabel aside={`${results.length} ${results.length === 1 ? "title" : "titles"}`}>
                    {q ? "Results" : SEARCH_SCOPES.find((s) => s.id === scope)?.label}
                  </SectionLabel>
                  <ul id={listId} role="listbox" aria-label="Results" className="mt-2 space-y-0.5">
                    {results.map((item, i) => {
                      const on = i === active;
                      return (
                        <motion.li
                          key={item.id}
                          id={`${listId}-${i}`}
                          role="option"
                          aria-selected={on}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, ease: EASE_OUT, delay: Math.min(i, 6) * 0.025 }}
                        >
                          <button
                            type="button"
                            onMouseMove={() => !on && setHighlight(i)}
                            onClick={() => onSelect(item.href)}
                            className={cn(
                              "flex w-full items-center gap-3.5 rounded-2xl p-2 pr-3 text-left transition-colors duration-200",
                              on ? "bg-fg/[0.06]" : "hover:bg-fg/[0.03]"
                            )}
                          >
                            <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-canvas">
                              <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-body font-medium text-fg">
                                <Highlight text={item.title} query={q} />
                              </span>
                              <span className="mt-0.5 block truncate text-caption text-fg/50">
                                {item.kind} · {item.genre} · {item.year}
                              </span>
                            </span>
                            <span className="hidden shrink-0 rounded-full bg-fg/[0.05] px-2.5 py-1 text-caption font-medium text-fg/55 sm:inline">
                              {item.where}
                            </span>
                            <span
                              aria-hidden
                              className={cn(
                                "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                                on ? "bg-lemon text-ink" : "text-fg/30"
                              )}
                            >
                              {on ? <CornerDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}
                            </span>
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <div className="flex flex-col items-center px-6 py-10 text-center">
                  <span className="flex size-14 items-center justify-center rounded-full bg-fg/[0.05] text-fg/50">
                    <SearchX aria-hidden className="size-6" />
                  </span>
                  <p className="mt-4 text-body font-semibold">No results for “{query.trim()}”</p>
                  <p className="mt-1 text-small text-fg/55">Check the spelling, or try one of these.</p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {TRENDING.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setQuery(item.title);
                          setScope("all");
                        }}
                        className="bubble rounded-full border border-fg/[0.08] px-4 py-2 text-small font-medium text-fg [--bubble-size:180%]"
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                </div>
              )
            ) : (
              <div className="space-y-7">
                <section>
                  <SectionLabel icon={Flame}>Trending now</SectionLabel>
                  <ul className="mt-3 grid grid-cols-3 gap-2.5 px-2 sm:grid-cols-6 sm:gap-3">
                    {TRENDING.map((item, i) => (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.08 + i * 0.04 }}
                      >
                        <button type="button" onClick={() => onSelect(item.href)} className="group/poster block w-full text-left">
                          <span className="relative block aspect-[2/3] overflow-hidden rounded-xl bg-canvas ring-1 ring-fg/[0.06] transition-shadow duration-300 group-hover/poster:ring-2 group-hover/poster:ring-accent group-focus-visible/poster:ring-2 group-focus-visible/poster:ring-accent">
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              sizes="(min-width: 640px) 104px, 30vw"
                              className="object-cover transition-transform duration-500 ease-out-expo group-hover/poster:scale-[1.06]"
                            />
                            <span className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
                            <span className="absolute left-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-black/45 text-caption font-bold text-white backdrop-blur-sm">
                              {i + 1}
                            </span>
                          </span>
                          <span className="mt-2 block truncate text-caption font-medium text-fg/80 group-hover/poster:text-fg">
                            {item.title}
                          </span>
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                </section>

                <section>
                  <SectionLabel>Jump to</SectionLabel>
                  <ul className="mt-3 grid gap-2 px-2 sm:grid-cols-3">
                    {QUICK_LINKS.map(({ label, hint, href, icon: Icon }) => (
                      <li key={href}>
                        <button
                          type="button"
                          onClick={() => onSelect(href)}
                          className="group/link flex w-full items-center gap-3 rounded-2xl border border-fg/[0.06] bg-canvas/60 p-3 text-left transition-colors duration-300 hover:border-fg/[0.14] hover:bg-canvas"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-tile text-tile-fg">
                            <Icon aria-hidden className="size-[1.1rem]" strokeWidth={1.9} />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-small font-semibold text-fg">{label}</span>
                            <span className="block truncate text-caption text-fg/50">{hint}</span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            )}
          </div>

          {/* ── keyboard hints (pointer devices) ──────────────── */}
          <div className="hidden items-center justify-between border-t border-fg/[0.06] px-5 py-3 text-caption text-fg/45 sm:flex">
            <span className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd> to move
              </span>
              <span className="flex items-center gap-1.5">
                <Kbd>↵</Kbd> to open
              </span>
              <span className="flex items-center gap-1.5">
                <Kbd>esc</Kbd> to close
              </span>
            </span>
            <span>{SEARCH_INDEX.length} titles</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}
