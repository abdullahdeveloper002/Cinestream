"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clapperboard,
  Info,
  Loader2,
  Play,
  Search,
  SearchX,
  Star,
  X,
} from "lucide-react";
import { EASE_OUT } from "@/shared/lib/motion";
import { Rail } from "@/modules/dashboard/components/Rail";
import {
  EmptyState,
  PageHeader,
  StatChip,
} from "@/modules/dashboard/components/PageParts";
import {
  MovieCard,
  movieGrid,
  movieHref,
  railCard,
} from "../components/MovieCard";
import { TrailerModal } from "../components/TrailerModal";

/** /dashboard/movies with TMDB connected: hero, live search, five rows. */
export function TmdbMoviesView({ sections, hero, heroTrailer }) {
  const [query, setQuery] = useState("");
  const searching = query.trim().length >= 2;

  return (
    <>
      <PageHeader
        eyebrow="Browse"
        icon={Clapperboard}
        title="Movies"
        description="Real films, live from The Movie Database. Search anything, open a title for cast and trailer."
      >
        <StatChip>
          <span className="size-2 rounded-full bg-emerald-400" aria-hidden />
          Live from TMDB
        </StatChip>
      </PageHeader>

      {hero ? <MovieHero movie={hero} trailer={heroTrailer} /> : null}

      <MovieSearchField value={query} onChange={setQuery} />

      <AnimatePresence mode="wait" initial={false}>
        {searching ? (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <SearchResults query={query.trim()} onClear={() => setQuery("")} />
          </motion.div>
        ) : (
          <motion.div
            key="rows"
            className="grid grid-cols-[minmax(0,1fr)] gap-12"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            {sections.map((section) => (
              <Rail
                key={section.id}
                id={`movies-${section.id}`}
                title={section.title}
                caption={section.caption}
              >
                {section.items.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    upcoming={section.id === "upcoming"}
                    className={railCard}
                  />
                ))}
              </Rail>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */

function MovieHero({ movie, trailer }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const meta = [movie.year, ...movie.genres.slice(0, 2)].filter(Boolean);

  return (
    <section
      aria-label={`Trending: ${movie.title}`}
      className="relative mb-10 overflow-hidden rounded-[1.75rem] bg-surface"
    >
      <div className="relative min-h-[clamp(21rem,34vw,26rem)]">
        <Image
          src={movie.backdrop ?? movie.poster}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 75vw, 100vw"
          className="object-cover object-top"
        />
        <span className="absolute inset-0 bg-linear-to-t from-black/90 via-black/45 to-black/10 md:bg-linear-to-r md:from-black/90 md:via-black/50 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-xl p-6 text-white sm:p-8 lg:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lemon px-3 py-1 text-caption font-semibold text-ink">
            #1 trending this week
          </span>
          <h2 className="mt-3 text-[clamp(1.875rem,1.4rem+1.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            {movie.title}
          </h2>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-white/70">
            {movie.rating ? (
              <span className="inline-flex items-center gap-1 font-semibold text-white">
                <Star aria-hidden className="size-3.5 fill-lemon text-lemon" />
                {movie.rating.toFixed(1)}
              </span>
            ) : null}
            {meta.map((part) => (
              <span key={part} className="flex items-center gap-2">
                <span aria-hidden className="size-1 rounded-full bg-white/40" />
                {part}
              </span>
            ))}
          </p>
          <p className="mt-3 line-clamp-2 text-small text-white/75 sm:line-clamp-3 sm:text-body">
            {movie.overview}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {trailer ? (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="bubble flex h-11 items-center gap-2 rounded-full bg-lemon px-5 text-small font-semibold text-ink [--bubble-fill:#fff] [--bubble-text:var(--color-ink)]"
              >
                <Play aria-hidden className="size-4 fill-current" /> Play trailer
              </button>
            ) : null}
            <Link
              href={movieHref(movie.id)}
              className="bubble flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-small font-semibold text-white backdrop-blur-md [--bubble-fill:#fff] [--bubble-text:var(--color-ink)]"
            >
              <Info aria-hidden className="size-4" /> More info
            </Link>
          </div>
        </div>
      </div>
      <TrailerModal
        trailer={trailer}
        title={movie.title}
        open={open}
        onClose={close}
      />
    </section>
  );
}

/* ------------------------------------------------------------------ */

function MovieSearchField({ value, onChange }) {
  return (
    <div className="relative mb-10">
      <label htmlFor="movie-search" className="sr-only">
        Search movies
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-fg/40"
      />
      <input
        id="movie-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") onChange("");
        }}
        placeholder="Search any movie, e.g. Inception"
        autoComplete="off"
        spellCheck={false}
        className="h-14 w-full rounded-full border border-fg/[0.08] bg-surface pl-14 pr-14 text-body text-fg outline-none transition-colors placeholder:text-fg/35 focus:border-lemon/60 [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-fg/50 transition-colors hover:bg-fg/[0.06] hover:text-fg"
        >
          <X aria-hidden className="size-4" />
        </button>
      ) : null}
    </div>
  );
}

/** Debounced search through /api/tmdb/search; stale answers are dropped. */
function SearchResults({ query, onClear }) {
  const [state, setState] = useState({ status: "loading", results: [], total: 0 });
  const latest = useRef(query);

  useEffect(() => {
    latest.current = query;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setState((s) => ({ ...s, status: "loading" }));
      try {
        const res = await fetch(`/api/tmdb/search?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        if (latest.current !== query) return;
        if (!res.ok) throw new Error(data.error ?? "Search failed.");
        setState({ status: "done", results: data.results, total: data.total });
      } catch (error) {
        if (error.name === "AbortError") return;
        setState({ status: "error", results: [], total: 0, message: error.message });
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const { status, results, total } = state;

  return (
    <section aria-labelledby="search-title">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 id="search-title" className="text-heading font-semibold">
          Results for “{query}”
        </h2>
        <p className="flex items-center gap-2 text-small text-fg/50" aria-live="polite">
          {status === "loading" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Searching…
            </>
          ) : status === "done" ? (
            `${total.toLocaleString()} found`
          ) : null}
        </p>
      </div>

      {status === "error" ? (
        <EmptyState
          icon={SearchX}
          title="Search isn't working right now"
          text={state.message}
        />
      ) : status === "done" && !results.length ? (
        <EmptyState
          icon={SearchX}
          title="No movies match"
          text="Check the spelling, or try the original title."
          action={
            <button
              type="button"
              onClick={onClear}
              className="text-small font-semibold text-accent hover:text-fg"
            >
              Clear search
            </button>
          }
        />
      ) : results.length ? (
        <ul className={movieGrid} aria-busy={status === "loading"}>
          {results.map((movie) => (
            <li key={movie.id}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      ) : (
        <SkeletonGrid />
      )}
    </section>
  );
}

function SkeletonGrid() {
  return (
    <ul className={movieGrid} aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <li key={i}>
          <div className="aspect-[2/3] animate-pulse rounded-2xl bg-surface" />
          <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-surface" />
          <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-surface" />
        </li>
      ))}
    </ul>
  );
}
