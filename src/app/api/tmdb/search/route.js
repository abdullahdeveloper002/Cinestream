import { NextResponse } from "next/server";
import { getSession } from "@/modules/auth/lib/getSession";
import { isTmdbConfigured, searchMovies } from "@/modules/tmdb/lib/tmdb";

/** GET /api/tmdb/search?q=dune — movie search for signed-in users. */
export async function GET(request) {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Sign in to search." }, { status: 401 });
  }
  if (!isTmdbConfigured()) {
    return NextResponse.json(
      { error: "TMDB is not configured." },
      { status: 503 },
    );
  }

  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 100) ?? "";
  if (query.length < 2) return NextResponse.json({ results: [], total: 0 });

  try {
    return NextResponse.json(await searchMovies(query));
  } catch (error) {
    return NextResponse.json(
      { error: error.message ?? "Search failed." },
      { status: error.status === 401 ? 502 : 500 },
    );
  }
}
