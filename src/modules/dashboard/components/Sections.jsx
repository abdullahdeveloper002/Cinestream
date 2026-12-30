"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import { EASE_OUT } from "@/shared/lib/motion";
import { useDashboard } from "../context/DashboardContext";
import {
  BROWSE,
  BROWSE_FILTERS,
  CONTINUE_WATCHING,
  FILTER_LABELS,
  TOP_TEN,
  titleById,
} from "../data/catalog";
import { Rail } from "./Rail";
import { TitleGrid } from "./Catalog";
import {
  EmptyState,
  SeeAll,
  Segmented,
  ViewToggle,
  lemonButton,
} from "./PageParts";
import { PosterCard, ProgressCard, RankCard } from "./TitleCards";

const KIND_OPTIONS = BROWSE_FILTERS.map((id) => ({
  id,
  label: FILTER_LABELS[id],
}));

export function ContinueWatching() {
  return (
    <Rail
      id="continue"
      title="Continue watching"
      caption="Pick up right where you stopped"
      action={<SeeAll href="/dashboard/continue-watching" />}
    >
      {CONTINUE_WATCHING.map((item) => (
        <ProgressCard key={item.id} item={item} />
      ))}
    </Rail>
  );
}

export function TopTen() {
  return (
    <Rail
      id="top-ten"
      title="Top 10 this week"
      caption="What everyone is watching right now"
    >
      {TOP_TEN.map((item, i) => (
        <RankCard key={item.id} item={item} rank={i + 1} />
      ))}
    </Rail>
  );
}

export function MyListEmpty() {
  return (
    <EmptyState
      icon={Bookmark}
      title="Your list is empty"
      text="Tap the + on any title to save it here for later."
      action={
        <Link href="/dashboard/discover" className={lemonButton}>
          Browse titles
        </Link>
      }
    />
  );
}

export function MyList() {
  const { myList } = useDashboard();
  const items = myList.map(titleById).filter((t) => t.title);

  if (!items.length) {
    return (
      <section aria-labelledby="my-list-title">
        <h2 id="my-list-title" className="mb-4 text-heading font-semibold">
          My List
        </h2>
        <MyListEmpty />
      </section>
    );
  }

  return (
    <Rail
      id="my-list"
      title="My List"
      caption={`${items.length} saved ${items.length === 1 ? "title" : "titles"}`}
      action={<SeeAll href="/dashboard/my-list" />}
    >
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="w-[clamp(9.5rem,14vw,11.5rem)] shrink-0 snap-start"
          >
            <PosterCard item={item} />
          </motion.div>
        ))}
      </AnimatePresence>
    </Rail>
  );
}

export function Browse() {
  const [filter, setFilter] = useState("All");
  const items =
    filter === "All" ? BROWSE : BROWSE.filter((t) => t.kind === filter);

  return (
    <section aria-labelledby="browse-title">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="browse-title" className="text-heading font-semibold">
            Browse
          </h2>
          <p className="mt-1 text-small text-fg/50">
            Hand-picked by our editors
          </p>
        </div>
        <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto">
          <Segmented
            label="Filter titles"
            options={KIND_OPTIONS}
            value={filter}
            onChange={setFilter}
            layoutId="home-browse"
            className="min-w-0"
          />
          <ViewToggle />
          <SeeAll href="/dashboard/discover" className="hidden 2xl:flex" />
        </div>
      </div>
      <TitleGrid items={items} />
    </section>
  );
}
