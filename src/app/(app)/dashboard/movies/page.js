import { KindView } from "@/modules/dashboard";
import { TmdbMoviesView, TmdbNotice } from "@/modules/tmdb";
import {
  getMoviesHome,
  getTrailer,
  isTmdbConfigured,
} from "@/modules/tmdb/lib/tmdb";

export const metadata = { title: "Movies" };

/**
 * Real films from TMDB when a key is set in .env.local; otherwise the
 * built-in catalogue (with a setup hint while developing).
 */
export default async function MoviesPage() {
  if (!isTmdbConfigured()) {
    return (
      <>
        {process.env.NODE_ENV === "development" ? <TmdbNotice /> : null}
        <KindView slug="movies" />
      </>
    );
  }

  let sections;
  try {
    sections = await getMoviesHome();
  } catch (error) {
    return (
      <>
        <TmdbNotice error={error.message} />
        <KindView slug="movies" />
      </>
    );
  }

  const hero = sections[0]?.items.find((m) => m.backdrop) ?? null;
  const heroTrailer = hero ? await getTrailer(hero.id).catch(() => null) : null;

  return (
    <TmdbMoviesView sections={sections} hero={hero} heroTrailer={heroTrailer} />
  );
}
