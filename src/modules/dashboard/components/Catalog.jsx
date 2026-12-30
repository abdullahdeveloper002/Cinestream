"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Play, Plus, SearchX, Star } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { useDashboard } from "../context/DashboardContext";
import {
  ALL_TITLES,
  BROWSE_FILTERS,
  blurb,
  FILTER_LABELS,
  SORTS,
  sortTitles,
} from "../data/catalog";
import {
  ChipRow,
  EmptyState,
  FilterField,
  Segmented,
  SortSelect,
  ViewToggle,
  lemonButton,
  posterGrid,
  rowList,
} from "./PageParts";
import { PosterCard, TitleRow } from "./TitleCards";

const ALL_GENRES = "All genres";
const KIND_OPTIONS = BROWSE_FILTERS.map((id) => ({
  id,
  label: FILTER_LABELS[id],
}));

export { blurb };

const tileMotion = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
  transition: { duration: 0.35, ease: EASE_OUT },
};

/**
 * Any collection of titles, shown as cards (grid) or rows (list). Switching
 * layout crossfades the whole set; filtering inside one layout fades items
 * in / out while the rest reflow.
 */
export function Collection({
  items,
  view,
  renderCard,
  renderRow,
  gridClass = posterGrid,
  listClass = rowList,
}) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.ul
        key={view}
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
        className={view === "list" ? listClass : gridClass}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((item) => (
            <motion.li key={item.id} layout {...tileMotion}>
              {view === "list" ? renderRow(item) : renderCard(item)}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </AnimatePresence>
  );
}

/** Titles as poster cards or list rows, following the dashboard's view setting. */
export function TitleGrid({ items }) {
  const { view } = useDashboard();
  return (
    <Collection
      items={items}
      view={view}
      renderCard={(item) => <PosterCard item={item} />}
      renderRow={(item) => <TitleRow item={item} />}
    />
  );
}

/**
 * Filterable catalogue: text filter, sort, genre chips and (on Discover,
 * where `kind` is not fixed) type tabs. Every control narrows one list, and
 * the result count is announced to screen readers.
 */
export function CatalogBrowser({ kind, title }) {
  const [query, setQuery] = useState("");
  const [kindTab, setKindTab] = useState("All");
  const [genre, setGenre] = useState(ALL_GENRES);
  const [sort, setSort] = useState("popular");

  const activeKind = kind ?? kindTab;
  const pool = useMemo(
    () =>
      activeKind === "All"
        ? ALL_TITLES
        : ALL_TITLES.filter((t) => t.kind === activeKind),
    [activeKind],
  );
  const genres = useMemo(
    () => [ALL_GENRES, ...[...new Set(pool.map((t) => t.genre))].sort()],
    [pool],
  );
  // a genre the new type has no titles in falls back to all genres
  const activeGenre = genres.includes(genre) ? genre : ALL_GENRES;

  const q = query.trim().toLowerCase();
  const items = sortTitles(
    pool.filter(
      (t) =>
        (activeGenre === ALL_GENRES || t.genre === activeGenre) &&
        (!q ||
          t.title.toLowerCase().includes(q) ||
          t.genre.toLowerCase().includes(q)),
    ),
    sort,
  );

  const reset = () => {
    setQuery("");
    setGenre(ALL_GENRES);
    setKindTab("All");
  };

  return (
    <section aria-label="Browse the catalogue">
      <div className="mb-6 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {kind ? (
            <h2 className="text-heading font-semibold">{title}</h2>
          ) : (
            <Segmented
              label="Type"
              options={KIND_OPTIONS}
              value={kindTab}
              onChange={setKindTab}
              layoutId="discover-kind"
              className="self-start"
            />
          )}
          {/* phones: filter on its own line, then sort + layout */}
          <div className="flex flex-wrap gap-2 sm:flex-nowrap lg:ml-auto">
            <FilterField
              value={query}
              onChange={setQuery}
              placeholder={`Filter ${kind ? FILTER_LABELS[kind].toLowerCase() : "titles"}`}
              className="min-w-0 basis-full sm:flex-1 sm:basis-auto lg:w-64 lg:flex-none"
            />
            <SortSelect value={sort} onChange={setSort} options={SORTS} />
            <ViewToggle className="ml-auto sm:ml-0" />
          </div>
        </div>
        <ChipRow
          label="Genre"
          options={genres}
          value={activeGenre}
          onChange={setGenre}
        />
      </div>

      <p aria-live="polite" className="mb-4 text-small text-fg/50">
        {items.length} {items.length === 1 ? "title" : "titles"}
        {activeGenre !== ALL_GENRES ? ` in ${activeGenre}` : ""}
        {q ? ` matching “${query.trim()}”` : ""}
      </p>

      {items.length ? (
        <TitleGrid items={items} />
      ) : (
        <EmptyState
          icon={SearchX}
          title="No titles match"
          text="Try another genre or a shorter search."
          action={
            <button type="button" onClick={reset} className={lemonButton}>
              Reset filters
            </button>
          }
        />
      )}
    </section>
  );
}

/** Wide lead card for a category page: its top-rated title. */
export function FeaturedBanner({ item, label = "Top rated" }) {
  const { inList, toggleList, notify } = useDashboard();
  const saved = inList(item.id);

  return (
    <section
      aria-label={`Featured: ${item.title}`}
      className="relative mb-10 overflow-hidden rounded-[1.75rem] bg-surface"
    >
      <div className="relative h-[clamp(19rem,32vw,23rem)]">
        <Image
          src={item.art ?? item.poster}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 75vw, 100vw"
          className="object-cover"
        />
        <span className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/5 md:bg-linear-to-r md:from-black/85 md:via-black/45 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-xl p-6 text-white sm:p-8 lg:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lemon px-3 py-1 text-caption font-semibold text-ink">
            <Star aria-hidden className="size-3 fill-current" /> {label}
          </span>
          <h2 className="mt-3 text-[clamp(1.875rem,1.4rem+1.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            {item.title}
          </h2>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-white/70">
            <span className="font-semibold text-white">★ {item.rating}</span>
            <Dot /> {item.year} <Dot /> {item.genre} <Dot /> {item.length}
            <span className="rounded-md border border-white/25 px-1.5 text-caption leading-5 text-white/80">
              {item.age}
            </span>
          </p>
          <p className="mt-3 line-clamp-2 text-small text-white/75 sm:text-body">
            {blurb(item)}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => notify(`Starting ${item.title}…`)}
              className="bubble flex h-11 items-center gap-2 rounded-full bg-lemon px-5 text-small font-semibold text-ink [--bubble-fill:#fff] [--bubble-text:var(--color-ink)]"
            >
              <Play aria-hidden className="size-4 fill-current" /> Play
            </button>
            <button
              type="button"
              onClick={() => toggleList(item)}
              aria-pressed={saved}
              className={cn(
                "bubble flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-small font-semibold text-white backdrop-blur-md [--bubble-fill:#fff] [--bubble-text:var(--color-ink)]",
              )}
            >
              {saved ? (
                <Check aria-hidden className="size-4" />
              ) : (
                <Plus aria-hidden className="size-4" />
              )}
              {saved ? "In My List" : "My List"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span aria-hidden className="size-1 rounded-full bg-white/40" />;
}
