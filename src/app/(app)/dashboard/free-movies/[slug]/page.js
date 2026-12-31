import { notFound } from "next/navigation";
import { WatchView, openMovieBySlug } from "@/modules/watch";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const movie = openMovieBySlug(slug);
  return movie
    ? { title: `Watch ${movie.title}`, description: movie.synopsis }
    : { title: "Film not found" };
}

/** /dashboard/free-movies/[slug]: stream one free film. */
export default async function WatchPage({ params }) {
  const { slug } = await params;
  if (!openMovieBySlug(slug)) notFound();
  return <WatchView slug={slug} />;
}
