import { KeyRound, TriangleAlert } from "lucide-react";

/**
 * Shown above the built-in catalogue when TMDB is not set up (dev only) or
 * when TMDB refused the request, so the fix is obvious.
 */
export function TmdbNotice({ error }) {
  const Icon = error ? TriangleAlert : KeyRound;
  return (
    <aside className="mb-8 flex flex-col gap-4 rounded-3xl border border-lemon/25 bg-lemon/[0.06] p-5 sm:flex-row sm:p-6">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-lemon text-ink">
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="min-w-0 text-small text-fg/70">
        <p className="text-body font-semibold text-fg">
          {error ? "Real movies couldn't load" : "Show real movies with TMDB"}
        </p>
        {error ? (
          <p className="mt-1">
            {error} Showing the built-in catalogue for now.
          </p>
        ) : (
          <>
            <p className="mt-1">
              Add your free TMDB key to{" "}
              <code className="rounded bg-fg/[0.08] px-1.5 py-0.5 text-caption">
                .env.local
              </code>{" "}
              in the project root, then restart the dev server:
            </p>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-canvas px-4 py-3 text-caption text-fg/80">
              TMDB_API_KEY=your_key_here
            </pre>
            <p className="mt-3 text-caption text-fg/50">
              Only you can see this note; it is hidden in production builds.
            </p>
          </>
        )}
      </div>
    </aside>
  );
}
