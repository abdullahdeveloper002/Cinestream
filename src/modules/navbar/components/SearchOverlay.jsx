"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight, Search, SearchX, X } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { SEARCH_INDEX, SEARCH_SCOPES, TRENDING_IDS } from "../data/search";

const MAX_RESULTS = 8;
const TRENDING = TRENDING_IDS.map((id) => SEARCH_INDEX.find((item) => item.id === id)).filter(Boolean);

/** Every genre in the index, most titles first. */
const GENRES = Object.entries(
  SEARCH_INDEX.reduce((acc, item) => ({ ...acc, [item.genre]: (acc[item.genre] ?? 0) + 1 }), {})
)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([genre]) => genre);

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

function SectionTitle({ children }) {
  return <h3 className="px-3 text-small font-semibold text-fg/60">{children}</h3>;
}

/**
 * Search panel. Full screen on phones, a floating panel on larger screens.
 * Type to search, tap a filter to narrow by type, tap a result to open it.
 * (Arrow keys, Enter and Esc also work.) Mounted only while open, so it
 * resets each time.
 */
export function SearchOverlay({ onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState(SEARCH_SCOPES[0].id);
  // -1 = nothing highlighted until the pointer or the arrow keys pick a row
  const [highlight, setHighlight] = useState(-1);
  const inputId = useId();
  const listId = useId();

  const q = query.trim().toLowerCase();
  const currentScope = SEARCH_SCOPES.find((s) => s.id === scope);
  const kinds = currentScope?.kinds;
  const browsing = Boolean(q) || Boolean(kinds);

  const results = useMemo(
    () =>
      browsing
        ? SEARCH_INDEX.filter((item) => (!kinds || kinds.includes(item.kind)) && matches(item, q)).slice(0, MAX_RESULTS)
        : [],
    [browsing, kinds, q]
  );
  const active = highlight < results.length ? highlight : -1;

  const focusInput = () => document.getElementById(inputId)?.focus();

  const runQuery = (text) => {
    setQuery(text);
    setScope("all");
    setHighlight(-1);
    focusInput();
  };

  const move = (step) => {
    const nextIndex =
      active < 0 ? (step > 0 ? 0 : results.length - 1) : (active + step + results.length) % results.length;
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
      onSelect(results[Math.max(active, 0)].href); // nothing picked: open the top result
    }
  };

  return (
    <>
      <motion.div
        aria-hidden
        data-search-backdrop
        className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{ duration: 0.3, ease: EASE_OUT }}
        onClick={onClose}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="pointer-events-none fixed inset-0 z-[151] flex justify-center sm:px-6 sm:pt-[10vh]"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
      >
        <div className="pointer-events-auto flex h-dvh w-full flex-col overflow-hidden bg-surface sm:h-auto sm:max-h-[min(78vh,40rem)] sm:max-w-[40rem] sm:self-start sm:rounded-card sm:border sm:border-fg/[0.08] sm:shadow-[0_40px_100px_-30px_rgb(var(--c-shadow))]">
          {/* ── search field ──────────────────────────────────── */}
          <div className="flex items-center gap-3 border-b border-fg/[0.08] pl-2 pr-4 pt-[env(safe-area-inset-top)] sm:px-5">
            {/* phones: back arrow closes the full-screen search */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="-mr-1 flex size-10 shrink-0 items-center justify-center rounded-full text-fg/70 hover:bg-fg/[0.06] hover:text-fg sm:hidden"
            >
              <ArrowLeft aria-hidden className="size-5" />
            </button>
            <Search aria-hidden className="hidden size-5 shrink-0 text-fg/45 sm:block" />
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
              aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setHighlight(-1);
              }}
              onKeyDown={onKeyDown}
              placeholder="Search titles or genres"
              className="h-16 min-w-0 flex-1 bg-transparent text-body text-fg placeholder:text-fg/40 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  focusInput();
                }}
                aria-label="Clear search"
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-fg/[0.1] text-fg/70 hover:text-fg sm:size-auto sm:bg-transparent sm:text-small sm:font-medium sm:text-fg/55"
              >
                <X aria-hidden className="size-3.5 sm:hidden" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="hidden size-9 shrink-0 items-center justify-center rounded-full text-fg/55 hover:bg-fg/[0.06] hover:text-fg sm:flex"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          {/* ── filters ───────────────────────────────────────── */}
          <div role="radiogroup" aria-label="Show" className="flex gap-2 px-4 py-3 sm:px-5">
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
                    setHighlight(-1);
                  }}
                  className={cn(
                    "h-9 min-w-0 flex-1 rounded-full border px-2 text-small font-medium sm:flex-none sm:px-4",
                    selected
                      ? "border-lemon bg-lemon text-ink"
                      : "border-fg/[0.1] text-fg/70 hover:border-fg/25 hover:text-fg"
                  )}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* ── content ───────────────────────────────────────── */}
          <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto px-1 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2 sm:px-2 sm:pb-5">
            {browsing ? (
              results.length ? (
                <>
                  <SectionTitle>
                    {results.length} {results.length === 1 ? "result" : "results"}
                  </SectionTitle>
                  <ul
                    id={listId}
                    role="listbox"
                    aria-label="Results"
                    onMouseLeave={() => setHighlight(-1)}
                    className="mt-2 px-1"
                  >
                    {results.map((item, i) => {
                      const on = i === active;
                      return (
                        <li key={item.id} id={`${listId}-${i}`} role="option" aria-selected={on}>
                          <button
                            type="button"
                            onMouseMove={() => !on && setHighlight(i)}
                            onClick={() => onSelect(item.href)}
                            className={cn(
                              "flex w-full items-center gap-4 rounded-xl p-2 pr-3 text-left",
                              on ? "bg-fg/[0.06]" : "hover:bg-fg/[0.04]"
                            )}
                          >
                            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-canvas">
                              <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-body font-medium text-fg">
                                <Highlight text={item.title} query={q} />
                              </span>
                              <span className="block truncate text-small text-fg/50">
                                {item.kind} · {item.genre} · {item.year}
                              </span>
                            </span>
                            <ChevronRight
                              aria-hidden
                              className={cn("size-5 shrink-0", on ? "text-fg/70" : "text-fg/25")}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <div className="flex flex-col items-center px-6 py-12 text-center">
                  <SearchX aria-hidden className="size-8 text-fg/35" />
                  <p className="mt-4 text-body font-semibold">
                    {q ? <>No matches for “{query.trim()}”</> : <>Nothing here yet</>}
                  </p>
                  <p className="mt-1 text-small text-fg/55">Try a different word, or pick one of these.</p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {TRENDING.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => runQuery(item.title)}
                        className="h-9 rounded-full border border-fg/[0.1] px-4 text-small font-medium text-fg/80 hover:border-fg/25 hover:text-fg"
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
                  <SectionTitle>Popular right now</SectionTitle>
                  <ul className="no-scrollbar mt-3 flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto px-3 sm:grid sm:grid-cols-6 sm:overflow-visible">
                    {TRENDING.map((item) => (
                      <li key={item.id} className="w-[6.5rem] shrink-0 snap-start sm:w-auto">
                        <button type="button" onClick={() => onSelect(item.href)} className="group/poster block w-full text-left">
                          <span className="relative block aspect-[2/3] overflow-hidden rounded-lg bg-canvas ring-1 ring-fg/[0.06] group-hover/poster:ring-2 group-hover/poster:ring-accent group-focus-visible/poster:ring-2 group-focus-visible/poster:ring-accent">
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              sizes="104px"
                              className="object-cover"
                            />
                          </span>
                          <span className="mt-2 block truncate text-small text-fg/75 group-hover/poster:text-fg">
                            {item.title}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <SectionTitle>Browse by genre</SectionTitle>
                  <div className="mt-3 flex flex-wrap gap-2 px-3">
                    {GENRES.map((genre) => (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => runQuery(genre)}
                        className="h-9 rounded-full border border-fg/[0.1] px-4 text-small text-fg/75 hover:border-fg/25 hover:text-fg"
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
