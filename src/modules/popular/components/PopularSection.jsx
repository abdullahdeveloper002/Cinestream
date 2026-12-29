"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";
import { CATEGORIES, POPULAR_COPY, SHOWS_BY_CATEGORY } from "../data/shows";
import { CategoryTabs } from "./CategoryTabs";
import { ShowsGrid } from "./ShowsGrid";

const PANEL_ID = "popular-panel";

export function PopularSection() {
  const [category, setCategory] = useState(CATEGORIES[0].id);

  return (
    <section id="popular" className="section-y relative overflow-hidden">
      <div className="container-page">
        <SectionHeading
          title={POPULAR_COPY.title}
          subtitle={POPULAR_COPY.subtitle}
          subtitleClassName="mt-3 font-normal text-accent"
        />
        <div className="mt-10 md:mt-14">
          <CategoryTabs categories={CATEGORIES} active={category} onChange={setCategory} panelId={PANEL_ID} />
        </div>
      </div>

      <div id={PANEL_ID} role="tabpanel" aria-labelledby={`tab-${category}`} className="mt-8 md:mt-10">
        <AnimatePresence mode="wait">
          <ShowsGrid key={category} shows={SHOWS_BY_CATEGORY[category]} />
        </AnimatePresence>
      </div>
    </section>
  );
}
