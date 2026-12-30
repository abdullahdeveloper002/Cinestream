"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { isDesktop, saveSidebarState } from "../lib/sidebar";
import { saveViewMode } from "../lib/view";

const STORAGE_KEY = "cs:my-list";
const DEFAULT_LIST = ["ember-queen", "cozy"];
const DEFAULT_REMINDERS = ["sky-riders", "dragon-rider"];

const DashboardContext = createContext(null);

/**
 * Dashboard-wide state, shared by every page under /dashboard:
 * - `user` from the session cookie (read on the server),
 * - My List (saved in localStorage, so it survives reloads),
 * - episode / release reminders,
 * - the sidebar: `collapsed` (desktop, remembered in a cookie) and
 *   `drawerOpen` (the slide-in panel on phones and tablets),
 * - `view`: grid or list layout for every title collection (cookie),
 * - a single toast for quick confirmations.
 */
export function DashboardProvider({
  user,
  initialCollapsed = false,
  initialView = "grid",
  children,
}) {
  const [myList, setMyList] = useState(DEFAULT_LIST);
  const [reminders, setReminders] = useState(DEFAULT_REMINDERS);
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [view, setViewState] = useState(initialView);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const loaded = useRef(false);

  // read the saved list after mount (localStorage is client-only)
  useEffect(() => {
    try {
      const saved = JSON.parse(
        window.localStorage.getItem(STORAGE_KEY) ?? "null",
      );
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from storage
      if (Array.isArray(saved)) setMyList(saved);
    } catch {
      /* ignore a corrupt entry */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (loaded.current)
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(myList));
  }, [myList]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const notify = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const toggleList = useCallback(
    (item) => {
      const saved = myList.includes(item.id);
      setMyList(
        saved ? myList.filter((id) => id !== item.id) : [item.id, ...myList],
      );
      notify(
        saved
          ? `Removed ${item.title} from My List`
          : `Added ${item.title} to My List`,
      );
    },
    [myList, notify],
  );

  const toggleReminder = useCallback(
    (item) => {
      const on = reminders.includes(item.id);
      setReminders(
        on ? reminders.filter((id) => id !== item.id) : [...reminders, item.id],
      );
      notify(on ? "Reminder off" : `We'll remind you about ${item.title}`);
    },
    [reminders, notify],
  );

  const setView = useCallback((next) => {
    setViewState(next);
    saveViewMode(next);
  }, []);

  const setSidebarCollapsed = useCallback((next) => {
    setCollapsed(next);
    saveSidebarState(next);
  }, []);

  /**
   * One control, two behaviours: on desktop it collapses / expands the docked
   * sidebar; on smaller screens (rail or no sidebar) it opens the drawer.
   */
  const toggleSidebar = useCallback(() => {
    if (isDesktop()) setSidebarCollapsed(!collapsed);
    else setDrawerOpen((open) => !open);
  }, [collapsed, setSidebarCollapsed]);

  const value = useMemo(
    () => ({
      user,
      myList,
      toggleList,
      inList: (id) => myList.includes(id),
      reminders,
      toggleReminder,
      collapsed,
      setSidebarCollapsed,
      toggleSidebar,
      drawerOpen,
      setDrawerOpen,
      view,
      setView,
      toast,
      notify,
    }),
    [
      user,
      myList,
      toggleList,
      reminders,
      toggleReminder,
      collapsed,
      setSidebarCollapsed,
      toggleSidebar,
      drawerOpen,
      view,
      setView,
      toast,
      notify,
    ],
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx)
    throw new Error("useDashboard must be used inside <DashboardProvider>");
  return ctx;
}
