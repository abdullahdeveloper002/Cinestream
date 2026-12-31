import {
  Bookmark,
  CalendarDays,
  Clapperboard,
  Compass,
  History,
  House,
  Popcorn,
  Smile,
  Tv,
} from "lucide-react";

export const DASH_ROOT = "/dashboard";

/** Sidebar "Menu" group: one page each. */
export const DASH_MENU = [
  { id: "home", label: "Home", icon: House, href: DASH_ROOT },
  {
    id: "discover",
    label: "Discover",
    icon: Compass,
    href: `${DASH_ROOT}/discover`,
  },
  { id: "series", label: "Series", icon: Tv, href: `${DASH_ROOT}/series` },
  {
    id: "movies",
    label: "Movies",
    icon: Clapperboard,
    href: `${DASH_ROOT}/movies`,
  },
  { id: "anime", label: "Anime", icon: Smile, href: `${DASH_ROOT}/anime` },
  {
    id: "free-movies",
    label: "Free movies",
    icon: Popcorn,
    href: `${DASH_ROOT}/free-movies`,
  },
];

/** Sidebar "Library" group. `count` shows the My List badge. */
export const DASH_LIBRARY = [
  {
    id: "my-list",
    label: "My List",
    icon: Bookmark,
    href: `${DASH_ROOT}/my-list`,
    count: true,
  },
  {
    id: "continue",
    label: "Continue watching",
    icon: History,
    href: `${DASH_ROOT}/continue-watching`,
  },
  {
    id: "coming-soon",
    label: "Coming soon",
    icon: CalendarDays,
    href: `${DASH_ROOT}/coming-soon`,
  },
];

/** Phone tab bar: the four destinations people use most. */
export const DASH_TABS = [
  DASH_MENU[0],
  DASH_MENU[1],
  DASH_LIBRARY[0],
  { ...DASH_LIBRARY[2], label: "Soon" },
];

/** Home matches only itself; every other entry also owns its sub-paths. */
export function isActivePath(href, pathname) {
  if (href === DASH_ROOT) return pathname === DASH_ROOT;
  return pathname === href || pathname.startsWith(`${href}/`);
}
