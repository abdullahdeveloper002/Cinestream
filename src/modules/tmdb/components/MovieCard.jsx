import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Star } from "lucide-react";
import { cn } from "@/shared/lib/cn";

export const movieHref = (id) => `/dashboard/movies/${id}`;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
});

/** "12 Mar" for upcoming films, so the card says when, not how good. */
export function releaseLabel(release) {
  if (!release) return "Date to be announced";
  return dateFormat.format(new Date(`${release}T00:00:00`));
}

/** TMDB score chip on poster art. */
export function ScoreBadge({ rating, className }) {
  if (!rating) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-caption font-semibold text-white backdrop-blur-md",
        className,
      )}
    >
      <Star aria-hidden className="size-3 fill-lemon text-lemon" />
      {rating.toFixed(1)}
    </span>
  );
}

/**
 * 2:3 poster that links to the film's page. `upcoming` swaps the score for
 * the release date. Sized by its parent (rail item or grid cell).
 */
export function MovieCard({ movie, upcoming = false, className, priority }) {
  const meta = [movie.year, movie.genres[0]].filter(Boolean).join(" · ");
  return (
    <article className={cn("group relative", className)}>
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-surface">
        <Image
          src={movie.poster}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1280px) 200px, (min-width: 640px) 26vw, 42vw"
          className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {upcoming ? (
          <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-lemon px-2 py-0.5 text-caption font-semibold text-ink">
            <CalendarDays aria-hidden className="size-3" />
            {releaseLabel(movie.release)}
          </span>
        ) : (
          <ScoreBadge rating={movie.rating} className="absolute left-2.5 top-2.5" />
        )}
      </div>
      <div className="mt-3 px-0.5">
        <h3 className="truncate text-body font-semibold">
          {/* the whole card is the link target */}
          <Link
            href={movieHref(movie.id)}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-lemon"
          >
            {movie.title}
          </Link>
        </h3>
        <p className="truncate text-small text-fg/50">{meta || "Film"}</p>
      </div>
    </article>
  );
}

/** Width of a card inside a horizontal rail. */
export const railCard = "w-[9.25rem] shrink-0 snap-start sm:w-[10.5rem] xl:w-[11.5rem]";

/** Grid for search results and "more like this". */
export const movieGrid =
  "grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-x-4 gap-y-7 sm:grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(11rem,1fr))]";
