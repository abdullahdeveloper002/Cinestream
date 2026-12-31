import { TriangleAlert } from "lucide-react";

/** Small warning line above the built-in catalogue when TMDB isn't working. */
export function TmdbNotice({ error }) {
  return (
    <p role="status" className="mb-4 flex items-center gap-2 text-small text-fg/55">
      <TriangleAlert aria-hidden className="size-4 shrink-0 text-accent" />
      {error ? "Couldn't load TMDB movies." : "TMDB key missing."}
    </p>
  );
}
