import { notFound, redirect } from "next/navigation";
import { MovieDetailView } from "@/modules/tmdb";
import { getMovie, isTmdbConfigured } from "@/modules/tmdb/lib/tmdb";

const parseId = (raw) => (/^\d{1,9}$/.test(raw) ? Number(raw) : null);

async function load(raw) {
  const id = parseId(raw);
  if (!id) return null;
  try {
    return await getMovie(id);
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

export async function generateMetadata({ params }) {
  if (!isTmdbConfigured()) return { title: "Movies" };
  const { id } = await params;
  const movie = await load(id).catch(() => null);
  return movie
    ? { title: movie.year ? `${movie.title} (${movie.year})` : movie.title, description: movie.overview }
    : { title: "Movie not found" };
}

/** /dashboard/movies/[id]: one TMDB film with cast, trailer and similar titles. */
export default async function MoviePage({ params }) {
  if (!isTmdbConfigured()) redirect("/dashboard/movies");
  const { id } = await params;
  const movie = await load(id);
  if (!movie) notFound();
  return <MovieDetailView movie={movie} />;
}
