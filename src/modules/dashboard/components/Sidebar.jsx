"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronsUpDown,
  CircleHelp,
  CreditCard,
  ChevronsLeft,
  LogOut,
  X,
} from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { BrandLogo, BrandWordmark } from "@/shared/components/brand/BrandLogo";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { endSession } from "@/modules/auth/actions/session";
import { useDashboard } from "../context/DashboardContext";
import { DASH_LIBRARY, DASH_MENU, isActivePath } from "../data/navigation";
import { PLAN_DETAILS } from "../data/plans";
import { useDismiss } from "../hooks/useDismiss";
import { DESKTOP_QUERY, isDesktop } from "../lib/sidebar";

/*
 * Layout maths: the panel has 12px side padding and every row keeps a fixed
 * 15px inner padding, so icons sit 36px from the left edge in both states.
 * The 72px rail (4.5rem) is exactly 2 × 36px, which centres them there with
 * no sideways shift while the width animates.
 */
const ROW_PAD = "px-[0.9375rem]";

/**
 * Docked sidebar (md and up): full height, flush with the left edge.
 * Desktop: full width with labels, or collapsed to an icon rail from the
 * header button / Ctrl+B (remembered). Tablet: always the rail; the header
 * button opens the full drawer over the page.
 */
export function Sidebar() {
  const { collapsed, toggleSidebar } = useDashboard();
  const [tip, setTip] = useState(null);

  // labels only need a tooltip while they are hidden (the rail state)
  const showTip = useCallback(
    (el, label, always = false) => {
      if (!always && isDesktop() && !collapsed) return;
      const r = el.getBoundingClientRect();
      setTip({ label, top: r.top + r.height / 2 });
    },
    [collapsed],
  );
  const hideTip = useCallback(() => setTip(null), []);

  const toggleLabel = () =>
    isDesktop()
      ? collapsed
        ? "Expand sidebar  Ctrl B"
        : "Collapse sidebar  Ctrl B"
      : "Open menu";

  return (
    <aside
      aria-label="Sidebar"
      className="dash-rail fixed inset-y-0 left-0 z-40 hidden w-(--dash-sidebar) flex-col border-r border-fg/[0.06] bg-surface transition-[width] duration-500 ease-out-expo md:flex"
    >
      <SidebarBody
        pillId="rail"
        onTip={showTip}
        onTipEnd={hideTip}
        headerAction={
          <button
            type="button"
            onClick={(e) => {
              toggleSidebar();
              setTip(null);
              e.currentTarget.blur();
            }}
            onMouseEnter={(e) => showTip(e.currentTarget, toggleLabel(), true)}
            onMouseLeave={hideTip}
            onFocus={(e) => showTip(e.currentTarget, toggleLabel(), true)}
            onBlur={hideTip}
            aria-label="Toggle sidebar"
            aria-keyshortcuts="Control+B Meta+B"
            className={cn(
              "z-10 ml-auto flex size-9 shrink-0 items-center justify-center rounded-lg text-fg/50 transition-[color,background-color,opacity] duration-300 hover:bg-fg/[0.06] hover:text-fg",
              // rail: sits over the logo mark, revealed on hover / focus
              "rail:absolute rail:left-3 rail:h-10 rail:w-12 rail:bg-surface rail:opacity-0 rail:group-hover/head:opacity-100 rail:focus-visible:opacity-100",
            )}
          >
            {/* « when open; turns to » when collapsed */}
            <ChevronsLeft
              aria-hidden
              className="size-[1.125rem] transition-transform duration-500 ease-out-expo rail:rotate-180"
            />
          </button>
        }
      />

      <AnimatePresence>
        {tip ? (
          <motion.span
            key={tip.label}
            role="tooltip"
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            style={{ top: tip.top }}
            className="pointer-events-none fixed left-[calc(var(--dash-sidebar)+0.5rem)] z-50 -translate-y-1/2 whitespace-pre rounded-lg bg-fg px-2.5 py-1.5 text-caption font-semibold text-canvas shadow-[0_10px_30px_-10px_rgb(var(--c-shadow))]"
          >
            {tip.label}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </aside>
  );
}

/**
 * The same navigation as a slide-in panel: phones (opened from the top bar)
 * and tablets (opened from the rail's header button). Closes on a link, the
 * scrim, Escape, or growing the window to desktop.
 */
export function SidebarDrawer() {
  const { drawerOpen, setDrawerOpen } = useDashboard();
  const { lock, unlock } = useSmoothScroll();
  const closeRef = useRef(null);
  const close = useCallback(() => setDrawerOpen(false), [setDrawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const opener = document.activeElement;
    lock();
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === "Escape" && close();
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onResize = (e) => e.matches && close();
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      unlock();
      opener?.focus?.({ preventScroll: true });
    };
  }, [drawerOpen, close, lock, unlock]);

  return (
    <AnimatePresence>
      {drawerOpen ? (
        <div key="drawer" className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            aria-hidden
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
          />
          <motion.aside
            id="dash-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="absolute inset-y-0 left-0 flex w-[min(17.5rem,86vw)] flex-col border-r border-fg/[0.06] bg-surface pb-[env(safe-area-inset-bottom)]"
          >
            <SidebarBody
              pillId="drawer"
              onNavigate={close}
              headerAction={
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-lg text-fg/60 transition-colors hover:bg-fg/[0.06] hover:text-fg"
                >
                  <X aria-hidden className="size-[1.125rem]" />
                </button>
              }
            />
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared content                                                     */
/* ------------------------------------------------------------------ */

const rowBase = cn(
  "relative flex h-10 w-full items-center gap-3 rounded-lg text-small transition-colors duration-200 short:h-9",
  ROW_PAD,
);
// labels stay in the DOM (they name the link) and fade out as the rail narrows
const labelClass =
  "relative min-w-0 flex-1 truncate whitespace-nowrap text-left transition-opacity duration-300 rail:opacity-0";

function SidebarBody({ pillId, onNavigate, onTip, onTipEnd, headerAction }) {
  const tipProps = (label) =>
    onTip
      ? {
          onMouseEnter: (e) => onTip(e.currentTarget, label),
          onMouseLeave: onTipEnd,
          onFocus: (e) => onTip(e.currentTarget, label),
          onBlur: onTipEnd,
        }
      : {};

  return (
    <>
      {/* header: same height as the top bar, so both lines meet */}
      <div className="group/head relative flex h-18 shrink-0 items-center gap-2 overflow-hidden px-3">
        <Link
          href="/"
          aria-label="CineStream home"
          onClick={onNavigate}
          className="flex h-10 items-center px-[0.875rem] text-[1.15rem] transition-opacity duration-300 rail:group-hover/head:opacity-0"
        >
          <BrandLogo
            wordmark={
              <span className="block transition-opacity duration-300 rail:opacity-0">
                <BrandWordmark />
              </span>
            }
          />
        </Link>
        {headerAction}
      </div>

      <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden px-3 pb-3 pt-2 short:pt-0">
        <NavGroup
          label="Browse"
          items={DASH_MENU}
          pillId={pillId}
          onNavigate={onNavigate}
          tipProps={tipProps}
        />
        <div aria-hidden className="mx-[0.9375rem] my-4 h-px bg-fg/[0.07] short:my-2.5" />
        <NavGroup
          label="Library"
          items={DASH_LIBRARY}
          pillId={pillId}
          onNavigate={onNavigate}
          tipProps={tipProps}
        />
      </div>

      <ProfileFooter
        tipProps={tipProps}
        onTipEnd={onTipEnd}
        onNavigate={onNavigate}
      />
    </>
  );
}

function NavGroup({ label, items, pillId, onNavigate, tipProps }) {
  const pathname = usePathname();
  const { myList } = useDashboard();

  return (
    <nav aria-label={label}>
      <p
        className={cn(
          "flex h-7 items-center whitespace-nowrap text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-fg/35 transition-opacity duration-300 rail:opacity-0 short:h-6",
          ROW_PAD,
        )}
      >
        {label}
      </p>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const active = isActivePath(item.href, pathname);
          const Icon = item.icon;
          const count = item.count ? myList.length : 0;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={onNavigate}
                {...tipProps(count ? `${item.label} · ${count}` : item.label)}
                className={cn(
                  rowBase,
                  active
                    ? "font-semibold text-fg"
                    : "font-medium text-fg/60 hover:bg-fg/[0.04] hover:text-fg",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId={`dash-nav-${pillId}`}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-fg/[0.07]"
                  >
                    {/* lemon marker on the panel edge */}
                    <span className="absolute -left-3 top-2 bottom-2 w-[3px] rounded-r-full bg-lemon" />
                  </motion.span>
                ) : null}
                <Icon
                  aria-hidden
                  className={cn(
                    "relative size-[1.125rem] shrink-0 transition-colors",
                    active && "text-accent",
                  )}
                  strokeWidth={active ? 2.2 : 1.9}
                />
                <span className={labelClass}>{item.label}</span>
                {count ? (
                  <>
                    <span className="relative shrink-0 rounded-md bg-fg/[0.08] px-1.5 text-caption font-semibold leading-5 text-fg/70 transition-opacity duration-300 rail:opacity-0">
                      {count}
                    </span>
                    {/* rail: a dot on the icon stands in for the count */}
                    <span
                      aria-hidden
                      className="absolute left-[1.75rem] top-2 size-2 rounded-full bg-lemon opacity-0 ring-2 ring-surface transition-opacity duration-300 rail:opacity-100 short:top-1.5"
                    />
                  </>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Account row: avatar, name, plan; opens a small account menu. */
function ProfileFooter({ tipProps, onTipEnd, onNavigate }) {
  const { user } = useDashboard();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);
  const plan = PLAN_DETAILS[user.plan];
  const initial = user.name.charAt(0).toUpperCase();

  return (
    <div ref={ref} className="relative shrink-0 border-t border-fg/[0.06] p-3">
      <button
        type="button"
        {...tipProps(user.name)}
        onClick={() => {
          onTipEnd?.();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex w-full items-center gap-3 overflow-hidden rounded-xl p-1.5 text-left transition-colors hover:bg-fg/[0.04] aria-expanded:bg-fg/[0.05]"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lemon text-small font-bold text-ink">
          {initial}
        </span>
        <span className="min-w-0 flex-1 leading-tight transition-opacity duration-300 rail:opacity-0">
          <span className="block truncate text-small font-semibold">
            {user.name}
          </span>
          <span className="block truncate text-caption text-fg/50">
            {plan.name} plan
          </span>
        </span>
        <ChevronsUpDown
          aria-hidden
          className="mr-1 size-4 shrink-0 text-fg/40 transition-opacity duration-300 rail:opacity-0"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="absolute inset-x-3 bottom-[calc(100%-0.25rem)] z-50 origin-bottom rounded-2xl border border-fg/[0.08] bg-surface p-1.5 shadow-[0_24px_60px_-20px_rgb(var(--c-shadow))] rail:bottom-3 rail:left-[calc(100%+0.5rem)] rail:right-auto rail:w-60 rail:origin-bottom-left"
          >
            <div className="px-2.5 pb-2 pt-1.5">
              <p className="truncate text-small font-semibold">{user.name}</p>
              <p className="truncate text-caption text-fg/50">
                {user.email || `${plan.name} plan · ${plan.quality}`}
              </p>
            </div>
            <div className="my-1 h-px bg-fg/[0.06]" />
            <MenuLink href="/#plans" icon={CreditCard} onClick={onNavigate}>
              Manage plan
              <span className="ml-auto text-caption font-semibold text-accent">
                {plan.quality}
              </span>
            </MenuLink>
            <MenuLink href="/#faq" icon={CircleHelp} onClick={onNavigate}>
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
  "flex h-9 w-full items-center gap-3 rounded-lg px-2.5 text-small text-fg/75 transition-colors hover:bg-fg/[0.05] hover:text-fg";

function MenuLink({ href, icon: Icon, onClick, children }) {
  return (
    <Link href={href} role="menuitem" onClick={onClick} className={menuItem}>
      <Icon aria-hidden className="size-4" /> {children}
    </Link>
  );
}
