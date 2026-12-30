"use client";

import { useEffect, useState } from "react";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";
import { CATEGORIES, POPULAR_COPY, SHOWS_BY_CATEGORY } from "../data/shows";
import { CategoryTabs } from "./CategoryTabs";
import { ShowsGrid } from "./ShowsGrid";

const PANEL_ID = "popular-panel";

export function PopularSection() {
  const [category, setCategory] = useState(CATEGORIES[0].id);
  // Fetch and decode every category's artwork while the browser is idle, so
  // the first switch to a new tab never waits on a download or a decode.
  useEffect(() => {
    const urls = new Set(Object.values(SHOWS_BY_CATEGORY).flatMap((shows) => shows.map((s) => s.image)));
    const warm = () =>
      urls.forEach((url) => {
        const img = new window.Image();
        img.src = url;
        img.decode?.().catch(() => {});
      });
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(warm, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(warm, 1500);
    return () => clearTimeout(id);
  }, []);

  const change = (id) => {
    if (id !== category) setCategory(id);
  };

  return (
    <section id="popular" className="section-y relative overflow-hidden">
      <div className="container-page">
        <SectionHeading
          title={POPULAR_COPY.title}
          subtitle={POPULAR_COPY.subtitle}
          subtitleClassName="mt-3 font-normal text-accent"
        />
        <div className="mt-10 md:mt-14">
          <CategoryTabs categories={CATEGORIES} active={category} onChange={change} panelId={PANEL_ID} />
        </div>
      </div>

      <div id={PANEL_ID} role="tabpanel" aria-labelledby={`tab-${category}`} className="mt-8 md:mt-10">
        {/* one grid for every category: switching only crossfades the artwork */}
        <ShowsGrid shows={SHOWS_BY_CATEGORY[category]} />
      </div>
    </section>
  );
}
