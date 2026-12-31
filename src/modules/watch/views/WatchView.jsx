"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Keyboard, Play } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { VideoPlayer } from "../components/VideoPlayer";
import { OPEN_MOVIES, nextOpenMovie, openMovieBySlug } from "../data/openMovies";
import { formatTime, progressShare, useWatchProgress } from "../lib/progress";
import { Meta, watchHref } from "./FreeMoviesView";

const SHORTCUTS = [
  ["Space", "Play / pause"],
  ["← →", "5 seconds"],
  ["J  L", "10 seconds"],
  ["M", "Mute"],
  ["F", "Full screen"],
];

/** /dashboard/free-movies/[slug]: the player, film details and the rest of the list. */
export function WatchView({ slug }) {
  const movie = openMovieBySlug(slug);
  const next = nextOpenMovie(slug);
  const progress = useWatchProgress();

  return (
    <>
      <Link
        href="/dashboard/free-movies"
        className="mb-4 inline-flex h-9 items-center gap-1.5 rounded-full pr-3 text-small font-medium text-fg/55 transition-colors hover:text-fg"
      >
        <ArrowLeft aria-hidden className="size-4" /> Free movies
      </Link>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          {/* key: a fresh player per film, so state never leaks between them */}
          <VideoPlayer key={movie.slug} movie={movie} next={next} autoPlay />

          <div className="mt-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <div className="min-w-0">
              <h1 className="text-[clamp(1.625rem,1.3rem+1.1vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">
                {movie.title}
              </h1>
              <Meta movie={movie} className="mt-1 text-fg/55" />
            </div>
            <a
              href={movie.site}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-fg/[0.1] px-4 text-small font-medium text-fg/75 transition-colors hover:border-fg/25 hover:text-fg"
            >
              About the film <ExternalLink aria-hidden className="size-3.5" />
            </a>
          </div>

          <p className="mt-4 max-w-3xl text-body leading-relaxed text-fg/70">
            {movie.synopsis}
          </p>
          <p className="mt-3 text-small text-fg/50">
            Directed by <span className="text-fg/75">{movie.director}</span>. ©
            Blender Foundation, licensed{" "}
            <a
              href={movie.licenseUrl}
              target="_blank"
              rel="noreferrer"
              className="hit-area text-fg/75 hover:text-accent"
            >
              {movie.license}
            </a>
            .
          </p>

          <div className="mt-6 hidden flex-wrap items-center gap-2 text-caption text-fg/50 lg:flex">
            <Keyboard aria-hidden className="mr-1 size-4" />
            {SHORTCUTS.map(([key, what]) => (
              <span key={key} className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1">
                <kbd className="font-sans font-semibold text-fg/75">{key}</kbd> {what}
              </span>
            ))}
          </div>
        </div>

        <aside aria-label="More free movies">
          <h2 className="mb-4 text-body font-semibold">More free movies</h2>
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {OPEN_MOVIES.map((m) => {
              const current = m.slug === movie.slug;
              const share = progressShare(progress[m.slug]);
              return (
                <li key={m.slug}>
                  <Link
                    href={watchHref(m.slug)}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-2xl border p-2 pr-3 transition-colors",
                      current
                        ? "border-lemon/40 bg-lemon/[0.06]"
                        : "border-fg/[0.06] bg-surface hover:border-fg/[0.14]",
                    )}
                  >
                    <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-canvas">
                      <Image src={m.art} alt="" fill sizes="112px" className="object-cover" />
                      {share ? (
                        <span className="absolute inset-x-1.5 bottom-1.5 h-1 overflow-hidden rounded-full bg-white/30">
                          <span className="block h-full bg-lemon" style={{ width: `${share * 100}%` }} />
                        </span>
                      ) : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-small font-semibold">{m.title}</span>
                      <span className="block truncate text-caption text-fg/50">
                        {current
                          ? "Now playing"
                          : share
                            ? `Resume from ${formatTime(progress[m.slug].t)}`
                            : `${m.year} · ${m.minutes} min`}
                      </span>
                    </span>
                    {current ? (
                      <span className="flex items-end gap-0.5" aria-hidden>
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className="w-0.5 animate-pulse rounded-full bg-lemon"
                            style={{ height: 6 + i * 4, animationDelay: `${i * 150}ms` }}
                          />
                        ))}
                      </span>
                    ) : (
                      <Play aria-hidden className="size-4 shrink-0 text-fg/35 transition-colors group-hover:text-accent" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </>
  );
}
