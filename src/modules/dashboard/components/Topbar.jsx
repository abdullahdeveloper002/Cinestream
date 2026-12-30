"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronDown,
  CircleHelp,
  LogOut,
  Menu,
  Settings,
  UserRound,
} from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { ThemeToggle } from "@/shared/components/ui/ThemeToggle";
import { endSession } from "@/modules/auth/actions/session";
import { useDashboard } from "../context/DashboardContext";
import { NOTIFICATIONS } from "../data/catalog";
import { PLAN_DETAILS } from "../data/plans";
import { useDismiss } from "../hooks/useDismiss";

const pop = {
  initial: { opacity: 0, y: -6, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.22, ease: EASE_OUT },
  },
  exit: { opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.15 } },
};

/** Sticky header: menu (phones), then notifications, theme and profile on the right. */
export function Topbar() {
  const { setDrawerOpen, drawerOpen } = useDashboard();

  return (
    <header className="sticky top-0 z-30 bg-canvas/80 backdrop-blur-xl">
      <div className="flex h-18 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          aria-controls="dash-drawer"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-fg/[0.08] bg-surface text-fg transition-colors hover:border-fg/[0.16] md:hidden"
        >
          <Menu aria-hidden className="size-[1.1rem]" />
        </button>

        <div className="ml-auto flex items-center gap-2">
          <Notifications />
          <ThemeToggle className="size-11 md:size-11" />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}

function Notifications() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(NOTIFICATIONS);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);
  const unread = items.filter((n) => n.unread).length;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={
          unread ? `Notifications, ${unread} unread` : "Notifications"
        }
        className="bubble relative flex size-11 items-center justify-center rounded-full border border-fg/[0.08] bg-surface text-fg [--bubble-size:240%]"
      >
        <Bell aria-hidden className="size-[1.1rem]" />
        {unread ? (
          <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-lemon ring-2 ring-surface" />
        ) : null}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            {...pop}
            className="fixed inset-x-4 top-[4.25rem] origin-top-right sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+0.5rem)] sm:w-[22rem] overflow-hidden rounded-2xl border border-fg/[0.08] bg-surface shadow-[0_24px_60px_-20px_rgb(var(--c-shadow))]"
          >
            <div className="flex items-center justify-between px-4 pb-2 pt-4">
              <p className="text-small font-semibold">Notifications</p>
              {unread ? (
                <button
                  type="button"
                  onClick={() =>
                    setItems((list) =>
                      list.map((n) => ({ ...n, unread: false })),
                    )
                  }
                  className="-mr-2 h-8 rounded-lg px-2 text-caption font-medium text-accent transition-colors hover:bg-fg/[0.05] hover:text-fg"
                >
                  Mark all as read
                </button>
              ) : null}
            </div>
            <ul className="pb-2">
              {items.map((n) => (
                <li
                  key={n.id}
                  className="flex gap-3 px-4 py-3 transition-colors hover:bg-fg/[0.03]"
                >
                  <span
                    className={cn(
                      "mt-1.5 size-2 shrink-0 rounded-full",
                      n.unread ? "bg-lemon" : "bg-fg/15",
                    )}
                  />
                  <div className="min-w-0">
                    <p className="text-small font-medium">{n.title}</p>
                    <p className="text-caption text-fg/55">{n.text}</p>
                    <p className="mt-1 text-caption text-fg/35">{n.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ProfileMenu() {
  const { user } = useDashboard();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);
  const plan = PLAN_DETAILS[user.plan];
  const initial = user.name.charAt(0).toUpperCase();

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
        className="flex h-11 items-center gap-2 rounded-full border border-fg/[0.08] bg-surface p-1 pr-1 transition-colors hover:border-fg/[0.16] sm:pr-3"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-lemon text-small font-bold text-ink">
          {initial}
        </span>
        <span className="hidden max-w-[8rem] truncate text-small font-medium sm:block">
          {user.name}
        </span>
        <ChevronDown
          aria-hidden
          className={cn(
            "hidden size-4 text-fg/45 transition-transform duration-300 sm:block",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            {...pop}
            role="menu"
            className="absolute right-0 top-[calc(100%+0.5rem)] w-64 origin-top-right overflow-hidden rounded-2xl border border-fg/[0.08] bg-surface p-2 shadow-[0_24px_60px_-20px_rgb(var(--c-shadow))]"
          >
            <div className="flex items-center gap-3 px-2 pb-3 pt-2">
              <span className="flex size-10 items-center justify-center rounded-full bg-lemon font-bold text-ink">
                {initial}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-small font-semibold">{user.name}</p>
                <p className="truncate text-caption text-fg/50">
                  {user.email || `${plan.name} plan`}
                </p>
              </div>
            </div>
            <div className="mb-1 flex items-center justify-between rounded-xl bg-canvas px-3 py-2 text-caption">
              <span className="text-fg/55">{plan.name} plan</span>
              <span className="font-semibold text-accent">{plan.quality}</span>
            </div>
            <MenuLink href="/#plans" icon={UserRound}>
              Manage plan
            </MenuLink>
            <MenuLink href="/#faq" icon={Settings}>
              Account settings
            </MenuLink>
            <MenuLink href="/#faq" icon={CircleHelp}>
              Help centre
            </MenuLink>
            <div className="my-1 h-px bg-fg/[0.06]" />
            <form action={endSession}>
              <button type="submit" role="menuitem" className={menuItem}>
                <LogOut aria-hidden className="size-4" /> Log out
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const menuItem =
  "flex h-10 w-full items-center gap-3 rounded-xl px-3 text-small text-fg/75 transition-colors hover:bg-fg/[0.05] hover:text-fg";

function MenuLink({ href, icon: Icon, children }) {
  return (
    <Link href={href} role="menuitem" className={menuItem}>
      <Icon aria-hidden className="size-4" /> {children}
    </Link>
  );
}
