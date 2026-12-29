"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_THEME, getTheme, subscribeTheme } from "@/shared/lib/theme";

/** Current theme ("dark" | "light"), kept in sync across components and tabs. */
export function useTheme() {
  return useSyncExternalStore(subscribeTheme, getTheme, () => DEFAULT_THEME);
}
