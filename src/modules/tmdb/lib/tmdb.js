import "server-only";

/**
 * Server-side client for The Movie Database (https://www.themoviedb.org).
 *
 * The key never reaches the browser: pages call these helpers on the
 * server, and the search box goes through /api/tmdb/search.
 *
 * Put ONE of these in .env.local (restart `next dev` afterwards):
 *   TMDB_API_KEY=...            the short "API Key" (v3)
 *   TMDB_READ_ACCESS_TOKEN=...  the long "API Read Access Token" (v4)
 */

// TMDB_API_BASE is optional: point it at a proxy or a local mock
const API = process.env.TMDB_API_BASE?.trim() || "https://api.themoviedb.org/3";
const IMAGES = "https://image.tmdb.org/t/p";
const HOUR = 60 * 60;
const DAY = HOUR * 24;

export class TmdbError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "TmdbError";
    this.status = status;
  }
}

function credentials() {
  const token = process.env.TMDB_READ_ACCESS_TOKEN?.trim();
  const key = process.env.TMDB_API_KEY?.trim();
  // the long read token pasted into TMDB_API_KEY is an easy mistake: it's a JWT
  if (!token && key?.startsWith("eyJ")) return { token: key };
  return { token, key };
}

export function isTmdbConfigured() {
  const { token, key } = credentials();
  return Boolean(token || key);
}

async function tmdb(path, params = {}, revalidate = HOUR) {
  const { token, key } = credentials();
  if (!token && !key) throw new TmdbError("TMDB is not configured.");

  const url = new URL(API + path);
  url.searchParams.set("language", "en-US");
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(name, String(value));
    }
  }
  if (!token) url.searchParams.set("api_key", key);

  let res;
  try {
    res = await fetch(url, {
      headers: {
        accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      next: { revalidate },
    });
  } catch {
    throw new TmdbError("Couldn't reach TMDB. Check your connection.");
  }

  if (!res.ok) {
    const message =
      res.status === 401
        ? "TMDB rejected the API key. Check the value in .env.local."
        : res.status === 404
          ? "TMDB has no record of that."
          : `TMDB answered with an error (${res.status}).`;
    throw new TmdbError(message, res.status);
  }
  return res.json();
}

/* ------------------------------------------------------------------ */
/*  Shaping                                                            */
/* ------------------------------------------------------------------ */

const image = (path, size) => (path ? `${IMAGES}/${size}${path}` : null);
const yearOf = (date) => (date ? Number(date.slice(0, 4)) : null);
const score = (value) => (value ? Math.round(value * 10) / 10 : null);

async function genreMap() {
  try {
    const data = await tmdb("/genre/movie/list", {}, DAY);
    return new Map(data.genres.map((g) => [g.id, g.name]));
  } catch {
    return new Map();
  }
}

/** The small shape every card uses. Ratings stay on TMDB's 0–10 scale. */
function toCard(movie, genres) {
  return {
    id: movie.id,
    title: movie.title ?? movie.name ?? "Untitled",
    year: yearOf(movie.release_date),
    release: movie.release_date || null,
    rating: score(movie.vote_average),
    votes: movie.vote_count ?? 0,
    genres: (movie.genre_ids ?? [])
      .map((id) => genres.get(id))
      .filter(Boolean),
    overview: movie.overview ?? "",
    poster: image(movie.poster_path, "w500"),
    backdrop: image(movie.backdrop_path, "w1280"),
  };
}

const withPoster = (cards) => cards.filter((c) => c.poster);

/** Prefer an official YouTube trailer, then any trailer, then a teaser. */
function pickTrailer(videos = []) {
  const yt = videos.filter((v) => v.site === "YouTube" && v.key);
  const rank = (v) =>
    (v.type === "Trailer" ? 0 : v.type === "Teaser" ? 2 : 4) +
    (v.official ? 0 : 1);
  const best = [...yt].sort((a, b) => rank(a) - rank(b))[0];
  return best && rank(best) < 4 ? { key: best.key, name: best.name } : null;
}

function certification(releaseDates) {
  const us = releaseDates?.results?.find((r) => r.iso_3166_1 === "US");
  return us?.release_dates?.find((d) => d.certification)?.certification ?? null;
}

/* ------------------------------------------------------------------ */
/*  Queries                                                            */
/* ------------------------------------------------------------------ */

export const MOVIE_LISTS = {
  trending: {
    path: "/trending/movie/week",
    title: "Trending this week",
    caption: "What the world is watching right now",
  },
  now_playing: {
    path: "/movie/now_playing",
    title: "In cinemas now",
    caption: "Showing on the big screen",
  },
  popular: {
    path: "/movie/popular",
    title: "Popular",
    caption: "Most watched on TMDB",
  },
  top_rated: {
    path: "/movie/top_rated",
    title: "Top rated of all time",
    caption: "The highest scores from TMDB members",
  },
  upcoming: {
    path: "/movie/upcoming",
    title: "Coming to cinemas",
    caption: "Release dates for the next few weeks",
  },
};

export async function getMovieList(list, page = 1) {
  const meta = MOVIE_LISTS[list];
  if (!meta) throw new TmdbError(`Unknown list "${list}".`);
  const [data, genres] = await Promise.all([
    tmdb(meta.path, { page, region: list === "trending" ? undefined : "US" }),
    genreMap(),
  ]);
  return withPoster(data.results.map((m) => toCard(m, genres)));
}

/**
 * Everything the Movies page needs, fetched in parallel. A list that fails
 * is dropped rather than taking the whole page down; if all fail, the
 * first error is thrown so the page can explain it.
 */
export async function getMoviesHome() {
  const ids = Object.keys(MOVIE_LISTS);
  const settled = await Promise.allSettled(ids.map((id) => getMovieList(id)));
  const sections = [];
  let firstError = null;
  settled.forEach((result, i) => {
    if (result.status === "fulfilled" && result.value.length) {
      sections.push({ id: ids[i], ...MOVIE_LISTS[ids[i]], items: result.value });
    } else if (result.status === "rejected") {
      firstError ??= result.reason;
    }
  });
  if (!sections.length && firstError) throw firstError;
  return sections;
}

export async function searchMovies(query, page = 1) {
  const [data, genres] = await Promise.all([
    tmdb(
      "/search/movie",
      { query, page, include_adult: "false" },
      HOUR / 6,
    ),
    genreMap(),
  ]);
  return {
    results: withPoster(data.results.map((m) => toCard(m, genres))),
    total: data.total_results ?? 0,
  };
}

/** Full detail for one film, with trailer, cast and similar titles. */
export async function getMovie(id) {
  const [m, allGenres] = await Promise.all([
    tmdb(`/movie/${id}`, {
      append_to_response: "videos,credits,release_dates,recommendations",
    }),
    genreMap(),
  ]);
  const crew = m.credits?.crew ?? [];

  return {
    id: m.id,
    title: m.title,
    tagline: m.tagline || null,
    overview: m.overview ?? "",
    year: yearOf(m.release_date),
    release: m.release_date || null,
    runtime: m.runtime || null,
    rating: score(m.vote_average),
    votes: m.vote_count ?? 0,
    genres: (m.genres ?? []).map((g) => g.name),
    certification: certification(m.release_dates),
    status: m.status ?? null,
    language: m.spoken_languages?.[0]?.english_name ?? null,
    homepage: m.homepage || null,
    poster: image(m.poster_path, "w500"),
    backdrop: image(m.backdrop_path, "original"),
    trailer: pickTrailer(m.videos?.results),
    directors: crew.filter((c) => c.job === "Director").map((c) => c.name),
    writers: [
      ...new Set(
        crew
          .filter((c) => c.department === "Writing")
          .map((c) => c.name),
      ),
    ].slice(0, 3),
    cast: (m.credits?.cast ?? []).slice(0, 14).map((c) => ({
      id: c.credit_id ?? c.id,
      name: c.name,
      character: c.character,
      photo: image(c.profile_path, "w185"),
    })),
    similar: withPoster(
      (m.recommendations?.results ?? []).map((r) => toCard(r, allGenres)),
    ).slice(0, 18),
  };
}

/** The trailer for one film (used by the Movies page hero). */
export async function getTrailer(id) {
  const data = await tmdb(`/movie/${id}/videos`);
  return pickTrailer(data.results);
}
