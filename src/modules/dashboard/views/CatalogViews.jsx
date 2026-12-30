"use client";

import { Clapperboard, Compass, Smile, Star, Tv } from "lucide-react";
import { ALL_TITLES, KIND_PAGES } from "../data/catalog";
import { CatalogBrowser, FeaturedBanner } from "../components/Catalog";
import { PageHeader, StatChip } from "../components/PageParts";

const KIND_ICONS = { series: Tv, movies: Clapperboard, anime: Smile };

const average = (items) =>
  (items.reduce((sum, t) => sum + t.rating, 0) / items.length).toFixed(1);

/** /dashboard/discover: the whole catalogue with every filter. */
export function DiscoverView() {
  return (
    <>
      <PageHeader
        eyebrow="Browse"
        icon={Compass}
        title="Discover"
        description="Everything on CineStream in one place. Narrow it down by type, genre or name."
      >
        <StatChip>{ALL_TITLES.length} titles</StatChip>
      </PageHeader>
      <CatalogBrowser />
    </>
  );
}

/** /dashboard/series, /movies, /anime: a featured pick, then the filtered catalogue. */
export function KindView({ slug }) {
  const page = KIND_PAGES[slug];
  const items = ALL_TITLES.filter((t) => t.kind === page.kind);
  // lead with the best-rated title that has wide key art, if any
  const ranked = [...items].sort((a, b) => b.rating - a.rating);
  const featured = ranked.find((t) => t.art) ?? ranked[0];

  return (
    <>
      <PageHeader
        eyebrow="Browse"
        icon={KIND_ICONS[slug]}
        title={page.title}
        description={page.description}
      >
        <StatChip>{items.length} titles</StatChip>
        <StatChip>
          <Star aria-hidden className="size-3.5 fill-lemon text-lemon" />
          {average(items)} average
        </StatChip>
      </PageHeader>
      <FeaturedBanner item={featured} />
      <CatalogBrowser
        kind={page.kind}
        title={`All ${page.title.toLowerCase()}`}
      />
    </>
  );
}
