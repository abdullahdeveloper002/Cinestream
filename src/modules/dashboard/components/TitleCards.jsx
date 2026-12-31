"use client";

import Image from "next/image";
import { Check, Play, Plus, Star } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { useDashboard } from "../context/DashboardContext";
import { blurb } from "../data/catalog";

/** Lemon play disc that scales in on card hover / focus. */
function PlayDisc({ className }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-12 scale-75 items-center justify-center rounded-full bg-lemon text-ink opacity-0 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] transition-[scale,opacity] duration-400 ease-out-expo group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100",
        className,
      )}
    >
      <Play className="size-4 translate-x-px fill-current" />
    </span>
  );
}

/**
 * Round "+ / ✓" toggle. `overlay` sits on artwork (dark glass); `plain`
 * sits on a surface (list rows).
 */
export function ListToggle({ item, tone = "overlay", className }) {
  const { inList, toggleList } = useDashboard();
  const saved = inList(item.id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggleList(item);
      }}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${item.title} from My List`
          : `Add ${item.title} to My List`
      }
      className={cn(
        "flex size-9 items-center justify-center rounded-full backdrop-blur-md transition-[background-color,color,scale] duration-300 active:scale-90",
        saved
          ? "bg-lemon text-ink"
          : tone === "plain"
            ? "border border-fg/[0.1] text-fg/70 hover:border-fg/25 hover:text-fg"
            : "bg-black/45 text-white hover:bg-black/65",
        className,
      )}
    >
      {saved ? (
        <Check aria-hidden className="size-4" />
      ) : (
        <Plus aria-hidden className="size-4" />
      )}
    </button>
  );
}

/** 16:9 card with a progress bar: Continue watching. */
export function ProgressCard({ item, className }) {
  const { notify } = useDashboard();
  return (
    <article
      className={cn(
        "group w-[min(78vw,20rem)] shrink-0 snap-start sm:w-[19rem] xl:w-[20.5rem]",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => notify(`Resuming ${item.title}…`)}
        aria-label={`Resume ${item.title}, ${item.left}`}
        className="relative block aspect-video w-full overflow-hidden rounded-2xl bg-surface"
      >
        <Image
          src={item.art}
          alt=""
          fill
          sizes="(min-width: 640px) 360px, 90vw"
          className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute inset-0 flex items-center justify-center">
          <PlayDisc />
        </span>
        <span className="absolute inset-x-3 bottom-3 h-1 overflow-hidden rounded-full bg-white/25">
          <span
            className="block h-full rounded-full bg-lemon"
            style={{ width: `${Math.round(item.progress * 100)}%` }}
          />
        </span>
      </button>
      <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <h3 className="truncate text-body font-semibold">{item.title}</h3>
          <p className="text-small text-fg/50">
            {item.episode} · {item.left}
          </p>
        </div>
      </div>
    </article>
  );
}

/** Tall poster with an outlined rank numeral behind it: Top 10. */
export function RankCard({ item, rank }) {
  return (
    <article className="group relative flex shrink-0 snap-start items-end overflow-y-clip">
      <span
        aria-hidden
        className="-mr-5 select-none pl-2 text-[clamp(6rem,9vw,8.5rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_color-mix(in_oklab,var(--color-fg)_28%,transparent)]"
      >
        {rank}
      </span>
      <div className="relative aspect-[2/3] w-[clamp(8.5rem,12vw,10.5rem)] overflow-hidden rounded-2xl bg-surface">
        <Image
          src={item.poster}
          alt={item.title}
          fill
          sizes="170px"
          className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <ListToggle
          item={item}
          className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
        />
        <div className="absolute inset-x-3 bottom-3 translate-y-2 text-white opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="truncate text-small font-semibold">{item.title}</p>
          <p className="flex items-center gap-1 text-caption text-white/70">
            <Star aria-hidden className="size-3 fill-lemon text-lemon" />{" "}
            {item.rating} · {item.kind}
          </p>
        </div>
      </div>
    </article>
  );
}

/** Square tile with title + meta underneath: My List and Browse. */
export function PosterCard({ item, className }) {
  const { notify } = useDashboard();
  return (
    <article className={cn("group", className)}>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
        <Image
          src={item.poster}
          alt={item.title}
          fill
          sizes="(min-width: 1280px) 220px, (min-width: 640px) 30vw, 45vw"
          className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <button
          type="button"
          onClick={() => notify(`Starting ${item.title}…`)}
          aria-label={`Play ${item.title}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <PlayDisc />
        </button>
        <ListToggle
          item={item}
          className="absolute right-2.5 top-2.5 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
        />
      </div>
      <div className="mt-3 px-0.5">
        <h3 className="truncate text-body font-semibold">{item.title}</h3>
        <p className="flex items-center gap-1.5 text-small text-fg/50">
          <Star aria-hidden className="size-3 fill-lemon text-lemon" />
          <span className="truncate">
            {item.rating} · {item.genre} · {item.year}
          </span>
        </p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  List ("linear") variants                                           */
/* ------------------------------------------------------------------ */

const rowShell =
  "group flex items-center gap-3 rounded-2xl border border-fg/[0.06] bg-surface p-2.5 pr-3 transition-colors duration-300 hover:border-fg/[0.14] sm:gap-5 sm:pr-4";

/** Small lemon play disc on a row thumbnail, shown on hover / focus. */
function ThumbPlay() {
  return (
    <span className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
      <span className="flex size-8 items-center justify-center rounded-full bg-lemon text-ink">
        <Play aria-hidden className="size-3.5 translate-x-px fill-current" />
      </span>
    </span>
  );
}

/** Horizontal row for a title: thumbnail, title, meta, synopsis, actions. */
export function TitleRow({ item }) {
  const { notify } = useDashboard();
  return (
    <article className={rowShell}>
      <button
        type="button"
        onClick={() => notify(`Starting ${item.title}…`)}
        aria-label={`Play ${item.title}`}
        className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-canvas sm:size-20"
      >
        <Image
          src={item.poster}
          alt=""
          fill
          sizes="80px"
          className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
        />
        <ThumbPlay />
      </button>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-body font-semibold">{item.title}</h3>
        <p className="flex items-center gap-1.5 text-small text-fg/50">
          <Star aria-hidden className="size-3 shrink-0 fill-lemon text-lemon" />
          <span className="truncate">
            {item.rating} · {item.kind} · {item.genre} · {item.year}
            <span className="hidden sm:inline"> · {item.length}</span>
          </span>
        </p>
        <p className="mt-1 hidden text-small text-fg/45 md:line-clamp-1">
          {blurb(item)}
        </p>
      </div>
      <span className="hidden shrink-0 rounded-md border border-fg/[0.12] px-1.5 text-caption leading-5 text-fg/60 lg:inline">
        {item.age}
      </span>
      <button
        type="button"
        onClick={() => notify(`Starting ${item.title}…`)}
        className="bubble hidden h-9 shrink-0 items-center gap-1.5 rounded-full bg-lemon px-4 text-small font-semibold text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)] sm:flex"
      >
        <Play aria-hidden className="size-3.5 fill-current" /> Play
      </button>
      <ListToggle item={item} tone="plain" className="shrink-0" />
    </article>
  );
}

/** Continue watching as a row: 16:9 thumbnail with progress, and Resume. */
export function ProgressRow({ item }) {
  const { notify } = useDashboard();
  const pct = Math.round(item.progress * 100);
  return (
    <article className={rowShell}>
      <button
        type="button"
        onClick={() => notify(`Resuming ${item.title}…`)}
        aria-label={`Resume ${item.title}, ${item.left}`}
        className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-canvas sm:w-40"
      >
        <Image
          src={item.art}
          alt=""
          fill
          sizes="160px"
          className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105"
        />
        <ThumbPlay />
        <span className="absolute inset-x-2 bottom-2 h-1 overflow-hidden rounded-full bg-white/25">
          <span
            className="block h-full rounded-full bg-lemon"
            style={{ width: `${pct}%` }}
          />
        </span>
      </button>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-body font-semibold">{item.title}</h3>
        <p className="truncate text-small text-fg/50">
          {item.episode} · {item.left}
        </p>
        <p className="mt-1 text-caption font-medium text-accent">
          {pct}% watched
        </p>
      </div>
      <button
        type="button"
        onClick={() => notify(`Resuming ${item.title}…`)}
        aria-label={`Resume ${item.title}`}
        className="bubble flex size-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-lemon text-small font-semibold text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)] sm:w-auto sm:px-4"
      >
        <Play aria-hidden className="size-3.5 fill-current" />
        <span aria-hidden className="hidden sm:inline">
          Resume
        </span>
      </button>
    </article>
  );
}
