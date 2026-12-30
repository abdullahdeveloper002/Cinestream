"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Play, Plus, Star } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { CurvedSurface } from "@/shared/components/shape/CurvedSurface";
import { useDashboard } from "../context/DashboardContext";
import { SPOTLIGHT } from "../data/catalog";

const INTERVAL = 8000;

/**
 * The dashboard's lead banner: rotating key art on the site's bent-screen
 * surface, title + meta + actions on the left, and a thumbnail switcher
 * (with a timer bar) bottom right. Pauses while hovered.
 */
export function Spotlight() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const { inList, toggleList, notify } = useDashboard();
  const item = SPOTLIGHT[index];
  const saved = inList(item.id);

  useEffect(() => {
    if (reduceMotion || paused) return undefined;
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % SPOTLIGHT.length),
      INTERVAL,
    );
    return () => clearTimeout(id);
  }, [index, paused, reduceMotion]);

  return (
    <section
      id="spotlight"
      aria-roledescription="carousel"
      aria-label="Spotlight"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <CurvedSurface
        radius={32}
        dipTop={12}
        className="relative isolate h-[clamp(26rem,40vw,32rem)] bg-surface text-white"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={item.id}
            className="absolute inset-0 -z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.01, delay: 1 } }}
            transition={{ duration: 1, ease: EASE_OUT }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: INTERVAL / 1000, ease: "linear" }}
            >
              <Image
                src={item.art}
                alt=""
                fill
                preload={index === 0}
                sizes="(min-width: 1280px) 60vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/85 via-black/45 to-black/0" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 via-transparent to-transparent" />

        <div className="flex h-full flex-col justify-end p-6 sm:p-9 lg:p-11">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: EASE_OUT, delay: 0.15 },
              }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.25 } }}
              className="max-w-[34rem]"
            >
              <span className="inline-flex h-7 items-center rounded-full bg-lemon px-3 text-caption font-semibold text-ink">
                {item.badge}
              </span>
              <h2 className="mt-4 text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {item.title}
              </h2>
              <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-small text-white/70">
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  <Star
                    aria-hidden
                    className="size-3.5 fill-lemon text-lemon"
                  />{" "}
                  {item.rating}
                </span>
                <Dot /> {item.year} <Dot /> {item.genre} <Dot /> {item.length}
                <span className="rounded-md border border-white/25 px-1.5 text-caption leading-5 text-white/80">
                  {item.age}
                </span>
              </p>
              <p className="mt-4 line-clamp-2 max-w-[30rem] text-body text-white/75">
                {item.synopsis}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => notify(`Starting ${item.title}…`)}
                  className="bubble flex h-12 items-center gap-2 rounded-full bg-lemon px-6 text-small font-semibold text-ink [--bubble-fill:#fff] [--bubble-text:var(--color-ink)]"
                >
                  <Play aria-hidden className="size-4 fill-current" />{" "}
                  {item.cta}
                </button>
                <button
                  type="button"
                  onClick={() => toggleList(item)}
                  aria-pressed={saved}
                  className="bubble flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-small font-semibold text-white backdrop-blur-md [--bubble-fill:#fff] [--bubble-text:var(--color-ink)]"
                >
                  {saved ? (
                    <Check aria-hidden className="size-4" />
                  ) : (
                    <Plus aria-hidden className="size-4" />
                  )}
                  {saved ? "In My List" : "My List"}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* switcher */}
        <div
          className="absolute right-6 top-8 hidden gap-2 md:flex lg:right-9 lg:top-9"
          role="tablist"
          aria-label="Choose a title"
        >
          {SPOTLIGHT.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={s.title}
                onClick={() => setIndex(i)}
                className={cn(
                  "group relative h-12 w-20 overflow-hidden rounded-lg ring-2 transition-[box-shadow,opacity] duration-300 2xl:h-14 2xl:w-24",
                  active
                    ? "ring-lemon"
                    : "opacity-60 ring-white/0 hover:opacity-100",
                )}
              >
                <Image
                  src={s.art}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 h-1 bg-black/40">
                  {active ? (
                    <motion.span
                      key={`${s.id}-${paused}`}
                      className="block h-full bg-lemon"
                      style={{ originX: 0 }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || reduceMotion ? 0 : 1 }}
                      transition={{
                        duration: paused ? 0 : INTERVAL / 1000,
                        ease: "linear",
                      }}
                    />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        {/* dots on phones */}
        <div
          className="absolute right-6 top-7 flex gap-1.5 md:hidden"
          aria-hidden
        >
          {SPOTLIGHT.map((s, i) => (
            <span
              key={s.id}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i === index ? "w-5 bg-lemon" : "w-1.5 bg-white/40",
              )}
            />
          ))}
        </div>
      </CurvedSurface>
    </section>
  );
}

function Dot() {
  return <span aria-hidden className="size-1 rounded-full bg-white/35" />;
}
