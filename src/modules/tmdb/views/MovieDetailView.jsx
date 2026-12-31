"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Play, Star, UserRound } from "lucide-react";
import { EASE_OUT } from "@/shared/lib/motion";
import { Rail } from "@/modules/dashboard/components/Rail";
import { MovieCard, railCard } from "../components/MovieCard";
import { TrailerModal } from "../components/TrailerModal";

const runtimeLabel = (minutes) =>
  minutes ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : null;

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT, delay: 0.06 * i },
  }),
};

/** /dashboard/movies/[id]: one TMDB film. */
export function MovieDetailView({ movie }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const upcoming = movie.release && new Date(movie.release) > new Date();

  const facts = [
    movie.directors.length && {
      label: movie.directors.length > 1 ? "Directors" : "Director",
      value: movie.directors.join(", "),
    },
    movie.writers.length && { label: "Writing", value: movie.writers.join(", ") },
    movie.release && {
      label: upcoming ? "Releases" : "Released",
      value: new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(
        new Date(`${movie.release}T00:00:00`),
      ),
    },
    movie.language && { label: "Language", value: movie.language },
    movie.status && { label: "Status", value: movie.status },
  ].filter(Boolean);

  return (
    <>
      <Link
        href="/dashboard/movies"
        className="mb-4 inline-flex h-9 items-center gap-1.5 rounded-full pr-3 text-small font-medium text-fg/55 transition-colors hover:text-fg"
      >
        <ArrowLeft aria-hidden className="size-4" /> All movies
      </Link>

      <section className="relative overflow-hidden rounded-[1.75rem] bg-surface">
        {movie.backdrop ? (
          <Image
            src={movie.backdrop}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover object-top opacity-60"
          />
        ) : null}
        <span className="absolute inset-0 bg-linear-to-t from-surface via-surface/80 to-surface/20 md:bg-linear-to-r md:from-surface md:via-surface/85 md:to-surface/10" />

        <div className="relative flex flex-col gap-6 p-5 sm:p-8 md:flex-row md:items-end md:gap-8 lg:p-10">
          {movie.poster ? (
            <motion.div
              variants={rise}
              initial="hidden"
              animate="visible"
              className="relative aspect-[2/3] w-36 shrink-0 overflow-hidden rounded-2xl shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8)] ring-1 ring-white/10 sm:w-44 lg:w-52"
            >
              <Image
                src={movie.poster}
                alt={`${movie.title} poster`}
                fill
                priority
                sizes="208px"
                className="object-cover"
              />
            </motion.div>
          ) : null}

          <div className="min-w-0 max-w-2xl">
            <motion.h1
              variants={rise}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-[clamp(2rem,1.5rem+2vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
            >
              {movie.title}
              {movie.year ? (
                <span className="ml-3 font-normal text-fg/40">{movie.year}</span>
              ) : null}
            </motion.h1>
            {movie.tagline ? (
              <motion.p
                variants={rise}
                initial="hidden"
                animate="visible"
                custom={2}
                className="mt-2 text-body italic text-fg/60"
              >
                {movie.tagline}
              </motion.p>
            ) : null}

            <motion.div
              variants={rise}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-4 flex flex-wrap items-center gap-2 text-small text-fg/70"
            >
              {movie.rating ? (
                <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-lemon px-3 font-semibold text-ink">
                  <Star aria-hidden className="size-3.5 fill-current" />
                  {movie.rating.toFixed(1)}
                  <span className="font-normal opacity-70">
                    ({movie.votes.toLocaleString()})
                  </span>
                </span>
              ) : null}
              {movie.certification ? (
                <span className="inline-flex h-8 items-center rounded-full border border-fg/15 px-3">
                  {movie.certification}
                </span>
              ) : null}
              {runtimeLabel(movie.runtime) ? (
                <span className="inline-flex h-8 items-center rounded-full border border-fg/15 px-3">
                  {runtimeLabel(movie.runtime)}
                </span>
              ) : null}
              {movie.genres.map((g) => (
                <span
                  key={g}
                  className="inline-flex h-8 items-center rounded-full bg-fg/[0.06] px-3"
                >
                  {g}
                </span>
              ))}
            </motion.div>

            {movie.overview ? (
              <motion.p
                variants={rise}
                initial="hidden"
                animate="visible"
                custom={4}
                className="mt-5 text-body leading-relaxed text-fg/75"
              >
                {movie.overview}
              </motion.p>
            ) : null}

            <motion.div
              variants={rise}
              initial="hidden"
              animate="visible"
              custom={5}
              className="mt-6 flex flex-wrap gap-3"
            >
              {movie.trailer ? (
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="bubble flex h-11 items-center gap-2 rounded-full bg-lemon px-5 text-small font-semibold text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)]"
                >
                  <Play aria-hidden className="size-4 fill-current" /> Play trailer
                </button>
              ) : (
                <span className="flex h-11 items-center rounded-full border border-fg/10 px-5 text-small text-fg/50">
                  No trailer yet
                </span>
              )}
              <a
                href={`https://www.themoviedb.org/movie/${movie.id}`}
                target="_blank"
                rel="noreferrer"
                className="bubble flex h-11 items-center gap-2 rounded-full border border-fg/15 px-5 text-small font-semibold [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)]"
              >
                View on TMDB <ExternalLink aria-hidden className="size-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {facts.length ? (
        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="min-w-0 rounded-2xl border border-fg/[0.06] bg-surface px-4 py-3"
            >
              <dt className="text-caption text-fg/45">{fact.label}</dt>
              <dd className="mt-0.5 truncate text-small font-semibold" title={fact.value}>
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12">
        {movie.cast.length ? (
          <Rail id="cast" title="Cast" caption="Who's in it">
            {movie.cast.map((person) => (
              <figure key={person.id} className="w-28 shrink-0 snap-start sm:w-32">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface">
                  {person.photo ? (
                    <Image
                      src={person.photo}
                      alt=""
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  ) : (
                    <UserRound
                      aria-hidden
                      className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 text-fg/20"
                    />
                  )}
                </div>
                <figcaption className="mt-2 px-0.5">
                  <p className="truncate text-small font-semibold">{person.name}</p>
                  {person.character ? (
                    <p className="truncate text-caption text-fg/50">
                      {person.character}
                    </p>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </Rail>
        ) : null}

        {movie.similar.length ? (
          <Rail id="similar" title="More like this" caption="Recommended by TMDB">
            {movie.similar.map((m) => (
              <MovieCard key={m.id} movie={m} className={railCard} />
            ))}
          </Rail>
        ) : null}
      </div>

      <TrailerModal
        trailer={movie.trailer}
        title={movie.title}
        open={open}
        onClose={close}
      />
    </>
  );
}
