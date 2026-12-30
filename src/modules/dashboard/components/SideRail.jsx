"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, BellRing, Bell } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { useDashboard } from "../context/DashboardContext";
import { COMING_SOON, UP_NEXT, WEEK_STATS } from "../data/catalog";
import { SeeAll } from "./PageParts";

export function Panel({ id, title, caption, action, children, className }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "scroll-mt-24 rounded-3xl border border-fg/[0.06] bg-surface p-5",
        className,
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="text-body font-semibold">
            {title}
          </h2>
          {caption ? (
            <p className="text-caption text-fg/45">{caption}</p>
          ) : null}
        </div>
        {action ? <div className="-mr-2 -mt-1.5">{action}</div> : null}
      </div>
      {children}
    </section>
  );
}

/**
 * "Your week" KPI row: label, value, delta against last week. The text stays
 * in the theme's text colours; the arrow icon carries the direction.
 */
export function WeekStats({ className }) {
  return (
    <Panel
      id="your-week"
      title="Your week"
      caption="Compared with last week"
      className={className}
    >
      <dl className="grid grid-cols-3 gap-2">
        {WEEK_STATS.map((s) => {
          const Arrow = s.up === false ? ArrowDownRight : ArrowUpRight;
          return (
            <div key={s.id} className="rounded-2xl bg-canvas px-2.5 py-3">
              <dt className="text-caption text-fg/50">{s.label}</dt>
              <dd className="mt-1 whitespace-nowrap text-[0.9375rem] font-semibold min-[360px]:text-[1.125rem] leading-tight tracking-[-0.02em]">
                {s.value}
              </dd>
              <dd className="mt-1 flex items-center gap-0.5 text-caption text-fg/55">
                {s.up === null ? null : (
                  <Arrow aria-hidden className="size-3.5 text-accent" />
                )}
                {s.delta}
              </dd>
            </div>
          );
        })}
      </dl>
    </Panel>
  );
}

export function UpNext({ className }) {
  const { reminders, toggleReminder } = useDashboard();

  return (
    <Panel
      id="up-next"
      title="Up next"
      caption="New episodes from your shows"
      className={className}
    >
      <ul className="space-y-3">
        {UP_NEXT.map((item) => {
          const on = reminders.includes(item.id);
          return (
            <li key={item.id} className="flex items-center gap-3">
              <span className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-xl bg-canvas">
                <Image
                  src={item.art}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-small font-semibold">
                  {item.title}
                </p>
                <p className="truncate text-caption text-fg/55">
                  {item.episode}
                </p>
                <p className="text-caption font-medium text-accent">
                  {item.when}
                </p>
              </div>
              <button
                type="button"
                aria-pressed={on}
                aria-label={
                  on
                    ? `Turn off reminder for ${item.title}`
                    : `Remind me about ${item.title}`
                }
                onClick={() => toggleReminder(item)}
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors",
                  on
                    ? "bg-lemon text-ink"
                    : "bg-canvas text-fg/60 hover:text-fg",
                )}
              >
                {on ? (
                  <BellRing aria-hidden className="size-4" />
                ) : (
                  <Bell aria-hidden className="size-4" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

export function ComingSoon({ className }) {
  return (
    <Panel
      id="coming-soon"
      title="Coming soon"
      caption="Mark your calendar"
      action={<SeeAll href="/dashboard/coming-soon" />}
      className={className}
    >
      <ul className="space-y-3">
        {COMING_SOON.slice(0, 3).map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl bg-canvas leading-none">
              <span className="text-body font-semibold">{item.day}</span>
              <span className="mt-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-fg/45">
                {item.month}
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-small font-semibold">{item.title}</p>
              <p className="truncate text-caption text-fg/55">
                {item.note} · {item.kind}
              </p>
            </div>
            <span className="relative size-11 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={item.poster}
                alt=""
                fill
                sizes="44px"
                className="object-cover"
              />
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
