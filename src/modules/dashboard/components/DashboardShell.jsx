"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { DashboardProvider, useDashboard } from "../context/DashboardContext";
import { DASH_TABS, isActivePath } from "../data/navigation";
import { Sidebar, SidebarDrawer } from "./Sidebar";
import { Topbar } from "./Topbar";

/**
 * Frame shared by every /dashboard page (it lives in the route's layout, so
 * the sidebar, top bar and state persist while pages change).
 *
 * --dash-sidebar drives the layout: 0 on phones (drawer + bottom tabs),
 * a 4.5rem icon rail on tablets, and 16.5rem on desktop, or the rail again
 * when the user collapses it.
 */
export function DashboardShell({ user, initialCollapsed, initialView, children }) {
  return (
    <DashboardProvider
      user={user}
      initialCollapsed={initialCollapsed}
      initialView={initialView}
    >
      <Frame>{children}</Frame>
    </DashboardProvider>
  );
}

function Frame({ children }) {
  const { collapsed, toggleSidebar } = useDashboard();

  // Ctrl / ⌘ + B toggles the sidebar (collapse on desktop, drawer elsewhere)
  useEffect(() => {
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "b") return;
      const t = e.target;
      if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))
        return;
      e.preventDefault();
      toggleSidebar();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleSidebar]);

  return (
    <div
      data-collapsed={collapsed || undefined}
      className="min-h-dvh [--dash-sidebar:0px] md:[--dash-sidebar:4.5rem] lg:[--dash-sidebar:16.5rem] lg:data-collapsed:[--dash-sidebar:4.5rem]"
    >
      <Sidebar />
      <SidebarDrawer />
      <div className="transition-[padding] duration-500 ease-out-expo md:pl-(--dash-sidebar)">
        <Topbar />
        <main className="px-4 pb-28 pt-2 sm:px-6 md:pb-14 lg:px-8">
          {children}
        </main>
      </div>
      <TabBar />
      <Toast />
    </div>
  );
}

/** Phone bottom navigation (tablets and up have the sidebar). */
function TabBar() {
  const pathname = usePathname();
  const { myList } = useDashboard();
  return (
    <nav
      aria-label="Dashboard"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-fg/[0.06] bg-canvas/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-4">
        {DASH_TABS.map((tab) => {
          const active = isActivePath(tab.href, pathname);
          const Icon = tab.icon;
          return (
            <li key={tab.id}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full w-full flex-col items-center justify-center gap-1 text-caption font-medium transition-colors",
                  active ? "text-accent" : "text-fg/50",
                )}
              >
                <span className="relative">
                  <Icon
                    aria-hidden
                    className="size-5"
                    strokeWidth={active ? 2.2 : 1.8}
                  />
                  {tab.count && myList.length ? (
                    <span className="absolute -right-2.5 -top-1.5 min-w-4 rounded-full bg-lemon px-1 text-center text-[0.625rem] font-bold leading-4 text-ink">
                      {myList.length}
                    </span>
                  ) : null}
                </span>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Toast() {
  const { toast } = useDashboard();
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 md:bottom-8 md:pl-(--dash-sidebar)"
    >
      <AnimatePresence>
        {toast ? (
          <motion.p
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="flex items-center gap-2 rounded-full bg-fg px-4 py-2.5 text-small font-medium text-canvas shadow-[0_20px_50px_-20px_rgb(var(--c-shadow))]"
          >
            <CircleCheck aria-hidden className="size-4 text-lemon" />{" "}
            {toast.message}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
