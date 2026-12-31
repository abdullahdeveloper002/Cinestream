"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Play, Popcorn, ShieldCheck } from "lucide-react";
import { EASE_OUT } from "@/shared/lib/motion";
import { PageHeader, StatChip } from "@/modules/dashboard/components/PageParts";
import { OPEN_MOVIES, OPEN_MOVIES_CREDIT } from "../data/openMovies";
import { formatTime, progressShare, useWatchProgress } from "../lib/progress";

export const watchHref = (slug) => `/dashboard/free-movies/${slug}`;

/** /dashboard/free-movies: full films anyone may stream, with saved progress. */
export function FreeMoviesView() {
  const progress = useWatchProgress();
  const [lead, ...rest] = OPEN_MOVIES;
  const totalMinutes = OPEN_MOVIES.reduce((sum, m) => sum + m.minutes, 0);

  return (
    <>
      <PageHeader
        eyebrow="Free & legal"
        icon={Popcorn}
        title="Free movies"
        description="Award-winning short films from the Blender Foundation. Free to stream, no subscription, no ads."
      >
        <StatChip>{OPEN_MOVIES.length} films</StatChip>
        <StatChip>
          <Clock aria-hidden className="size-3.5" /> {totalMinutes} min in total
        </StatChip>
      </PageHeader>

      <LeadCard movie={lead} entry={progress[lead.slug]} />

      <h2 className="mb-4 mt-12 text-heading font-semibold">More free films</h2>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {rest.map((movie, i) => (
          <motion.li
            key={movie.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.08 * i }}
          >
            <FilmCard movie={movie} entry={progress[movie.slug]} />
          </motion.li>
        ))}
      </ul>

      <p className="mt-12 flex items-start gap-2 border-t border-fg/[0.06] pt-6 text-caption text-fg/45">
        <ShieldCheck aria-hidden className="mt-px size-4 shrink-0 text-fg/40" />
        <span>
          {OPEN_MOVIES_CREDIT} Streamed from the Internet Archive.
        </span>
      </p>
    </>
  );
}

function resumeLabel(entry) {
  return progressShare(entry) ? `Resume from ${formatTime(entry.t)}` : "Watch now";
}

function ProgressLine({ entry, className }) {
  const share = progressShare(entry);
  if (!share) return null;
  return (
    <span className={className}>
      <span className="block h-1 overflow-hidden rounded-full bg-white/25">
        <span className="block h-full rounded-full bg-lemon" style={{ width: `${share * 100}%` }} />
      </span>
    </span>
  );
}

function LeadCard({ movie, entry }) {
  return (
    <section
      aria-label={`Featured: ${movie.title}`}
      className="group relative overflow-hidden rounded-[1.75rem] bg-surface"
    >
      <div className="relative h-[clamp(21rem,36vw,27rem)]">
        <Image
          src={movie.art}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 75vw, 100vw"
          className="object-cover transition-[scale] duration-1000 ease-out-expo group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/5 md:bg-linear-to-r md:from-black/85 md:via-black/45 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-xl p-6 text-white sm:p-8 lg:p-10">
          <span className="inline-flex rounded-full bg-lemon px-3 py-1 text-caption font-semibold text-ink">
            Full film · Free
          </span>
          <h2 className="mt-3 text-[clamp(1.875rem,1.4rem+1.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            {movie.title}
          </h2>
          <Meta movie={movie} className="mt-2 text-white/70" />
          <p className="mt-3 line-clamp-3 text-small text-white/75 sm:text-body">
            {movie.synopsis}
          </p>
          <ProgressLine entry={entry} className="mt-4 block max-w-xs" />
          <Link
            href={watchHref(movie.slug)}
            className="bubble mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-lemon px-5 text-small font-semibold text-ink [--bubble-fill:#fff] [--bubble-text:var(--color-ink)]"
          >
            <Play aria-hidden className="size-4 fill-current" /> {resumeLabel(entry)}
          </Link>
        </div>
      </div>
    </section>
  );
}

function FilmCard({ movie, entry }) {
  return (
    <article className="group relative">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-surface">
        <Image
          src={movie.art}
          alt=""
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-12 scale-75 items-center justify-center rounded-full bg-lemon text-ink opacity-0 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] transition-[scale,opacity] duration-400 ease-out-expo group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100">
            <Play aria-hidden className="size-4 translate-x-px fill-current" />
          </span>
        </span>
        <span className="absolute right-2.5 top-2.5 rounded-full bg-black/60 px-2 py-0.5 text-caption font-semibold text-white backdrop-blur-md">
          {movie.minutes} min
        </span>
        <ProgressLine entry={entry} className="absolute inset-x-3 bottom-3" />
      </div>
      <div className="mt-3 px-0.5">
        <h3 className="truncate text-body font-semibold">
          <Link
            href={watchHref(movie.slug)}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-lemon"
          >
            {movie.title}
          </Link>
        </h3>
        <Meta movie={movie} className="text-fg/50" />
        <p className="mt-1.5 line-clamp-2 text-small text-fg/55">{movie.synopsis}</p>
      </div>
    </article>
  );
}

export function Meta({ movie, className }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-small ${className ?? ""}`}>
      <span>{movie.year}</span>
      <span aria-hidden className="size-1 rounded-full bg-current opacity-50" />
      <span>{movie.genre}</span>
      <span aria-hidden className="size-1 rounded-full bg-current opacity-50" />
      <span>{movie.minutes} min</span>
      <span className="rounded-md border border-current/30 px-1.5 text-caption leading-5 opacity-80">
        {movie.age}
      </span>
    </p>
  );
}
