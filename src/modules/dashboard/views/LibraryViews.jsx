"use client";

import Image from "next/image";
import { useState } from "react";
import { Bell, BellRing, Bookmark, CalendarDays, History } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { useDashboard } from "../context/DashboardContext";
import {
  ALL_TITLES,
  COMING_SOON,
  CONTINUE_WATCHING,
  sortTitles,
  titleById,
} from "../data/catalog";
import { Collection, TitleGrid, blurb } from "../components/Catalog";
import { MyListEmpty } from "../components/Sections";
import { UpNext, WeekStats } from "../components/SideRail";
import {
  PageHeader,
  SortSelect,
  StatChip,
  ViewToggle,
} from "../components/PageParts";
import { ProgressCard, ProgressRow } from "../components/TitleCards";

const LIST_SORTS = [
  { id: "recent", label: "Recently added" },
  { id: "rating", label: "Top rated" },
  { id: "title", label: "A to Z" },
];

/** /dashboard/my-list: every saved title, plus picks from the same genres. */
export function MyListView() {
  const { myList } = useDashboard();
  const [sort, setSort] = useState("recent");
  const saved = myList.map(titleById).filter((t) => t.title);
  const items = sort === "recent" ? saved : sortTitles(saved, sort);

  const genres = new Set(saved.map((t) => t.genre));
  const picks = ALL_TITLES.filter(
    (t) => genres.has(t.genre) && !myList.includes(t.id),
  ).slice(0, 6);

  return (
    <>
      <PageHeader
        eyebrow="Library"
        icon={Bookmark}
        title="My List"
        description="Titles you saved for later. Add or remove one with the + on any poster."
      >
        <StatChip>
          {saved.length} saved {saved.length === 1 ? "title" : "titles"}
        </StatChip>
        {saved.length > 1 ? (
          <SortSelect value={sort} onChange={setSort} options={LIST_SORTS} />
        ) : null}
        <ViewToggle />
      </PageHeader>

      {saved.length ? <TitleGrid items={items} /> : <MyListEmpty />}

      {picks.length ? (
        <section aria-labelledby="picks-title" className="mt-14">
          <h2 id="picks-title" className="text-heading font-semibold">
            You might also like
          </h2>
          <p className="mb-5 mt-1 text-small text-fg/50">
            More from the genres on your list
          </p>
          <TitleGrid items={picks} />
        </section>
      ) : null}
    </>
  );
}

/** /dashboard/continue-watching: everything in progress, with episode alerts beside it. */
export function ContinueView() {
  const { view } = useDashboard();
  return (
    <>
      <PageHeader
        eyebrow="Library"
        icon={History}
        title="Continue watching"
        description="Pick up right where you stopped, on any of your devices."
      >
        <StatChip>{CONTINUE_WATCHING.length} in progress</StatChip>
        <ViewToggle />
      </PageHeader>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-10 xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="min-w-0">
          <Collection
            items={CONTINUE_WATCHING}
            view={view}
            gridClass="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] content-start gap-x-5 gap-y-8"
            renderCard={(item) => (
              <ProgressCard item={item} className="w-full sm:w-full xl:w-full" />
            )}
            renderRow={(item) => <ProgressRow item={item} />}
          />
        </div>
        <aside
          aria-label="Your activity"
          className="grid grid-cols-[minmax(0,1fr)] content-start gap-4 md:grid-cols-2 xl:sticky xl:top-22 xl:grid-cols-1 xl:self-start"
        >
          <UpNext />
          <WeekStats />
        </aside>
      </div>
    </>
  );
}

/** /dashboard/coming-soon: release calendar grouped by month, with reminders. */
export function ComingSoonView() {
  const { reminders, view } = useDashboard();
  const groups = [];
  for (const item of COMING_SOON) {
    const last = groups.at(-1);
    if (last?.[0] === item.group) last[1].push(item);
    else groups.push([item.group, [item]]);
  }
  const on = COMING_SOON.filter((i) => reminders.includes(i.id)).length;

  return (
    <>
      <PageHeader
        eyebrow="Library"
        icon={CalendarDays}
        title="Coming soon"
        description="New seasons and premieres on the way. Turn on a reminder and we will tell you the day it lands."
      >
        <StatChip>{COMING_SOON.length} releases</StatChip>
        <StatChip>
          <BellRing aria-hidden className="size-3.5 text-accent" />
          {on} {on === 1 ? "reminder" : "reminders"}
        </StatChip>
        <ViewToggle />
      </PageHeader>

      <div className="space-y-10">
        {groups.map(([month, items]) => (
          <section key={month} aria-labelledby={`month-${items[0].id}`}>
            <h2
              id={`month-${items[0].id}`}
              className="mb-4 text-caption font-semibold uppercase tracking-[0.16em] text-fg/45"
            >
              {month}
            </h2>
            <Collection
              items={items}
              view={view}
              gridClass="grid grid-cols-[repeat(auto-fill,minmax(15.5rem,1fr))] gap-4"
              listClass="grid grid-cols-[minmax(0,1fr)] gap-3 2xl:grid-cols-2"
              renderCard={(item) => <ReleaseCard item={item} />}
              renderRow={(item) => <ReleaseRow item={item} />}
            />
          </section>
        ))}
      </div>
    </>
  );
}

function ReminderButton({ item, compact = false }) {
  const { reminders, toggleReminder } = useDashboard();
  const on = reminders.includes(item.id);
  return (
    <button
      type="button"
      onClick={() => toggleReminder(item)}
      aria-pressed={on}
      aria-label={
        on ? `Turn off reminder for ${item.title}` : `Remind me about ${item.title}`
      }
      className={cn(
        "flex size-10 shrink-0 items-center justify-center gap-2 rounded-full text-small font-semibold transition-colors",
        !compact && "sm:w-auto sm:px-4",
        on
          ? "bg-lemon text-ink"
          : "border border-fg/[0.1] text-fg/70 hover:border-fg/25 hover:text-fg",
      )}
    >
      {on ? (
        <BellRing aria-hidden className="size-4" />
      ) : (
        <Bell aria-hidden className="size-4" />
      )}
      {compact ? null : (
        <span aria-hidden className="hidden sm:inline">
          {on ? "Reminder on" : "Remind me"}
        </span>
      )}
    </button>
  );
}

/** Release as a card: art with the date and a badge, then title and reminder. */
function ReleaseCard({ item }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-fg/[0.06] bg-surface transition-colors duration-300 hover:border-fg/[0.14]">
      <div className="relative aspect-video overflow-hidden bg-canvas">
        <Image
          src={item.art ?? item.poster}
          alt=""
          fill
          sizes="(min-width: 1024px) 360px, 90vw"
          className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 flex flex-col items-center rounded-xl bg-black/55 px-2.5 py-1.5 leading-none text-white backdrop-blur-md">
          <span className="text-[1.125rem] font-semibold tracking-[-0.02em]">
            {item.day}
          </span>
          <span className="mt-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white/70">
            {item.month}
          </span>
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-lemon px-2.5 py-0.5 text-caption font-semibold text-ink">
          {item.note}
        </span>
      </div>
      <div className="flex flex-1 items-start gap-3 p-4">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-body font-semibold">{item.title}</h3>
          <p className="truncate text-small text-fg/50">
            {item.weekday} · {item.kind} · {item.genre}
          </p>
          <p className="mt-2 line-clamp-2 text-small text-fg/55">
            {blurb(item)}
          </p>
        </div>
        <ReminderButton item={item} compact />
      </div>
    </article>
  );
}

function ReleaseRow({ item }) {
  return (
    <article className="flex items-center gap-4 rounded-3xl border border-fg/[0.06] bg-surface p-3 sm:gap-5 sm:p-4">
      <span className="flex w-14 shrink-0 flex-col items-center justify-center self-stretch rounded-2xl bg-canvas py-2 leading-none sm:w-16">
        <span className="text-caption font-medium text-fg/45">
          {item.weekday}
        </span>
        <span className="mt-1 text-[1.5rem] font-semibold tracking-[-0.03em]">
          {item.day}
        </span>
        <span className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-fg/45">
          {item.month}
        </span>
      </span>
      <span className="relative hidden aspect-video w-40 shrink-0 overflow-hidden rounded-2xl bg-canvas sm:block lg:w-48">
        <Image
          src={item.art ?? item.poster}
          alt=""
          fill
          sizes="192px"
          className="object-cover"
        />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-caption font-semibold uppercase tracking-[0.12em] text-accent">
          {item.note}
        </p>
        <h3 className="mt-0.5 truncate text-body font-semibold sm:text-[1.125rem]">
          {item.title}
        </h3>
        <p className="truncate text-small text-fg/50">
          {item.kind} · {item.genre} · {item.age}
        </p>
        <p className="mt-1.5 hidden text-small text-fg/60 md:line-clamp-1">
          {blurb(item)}
        </p>
      </div>
      <ReminderButton item={item} />
    </article>
  );
}
