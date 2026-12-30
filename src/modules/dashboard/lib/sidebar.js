/**
 * The desktop sidebar's expanded / collapsed choice lives in a cookie (not
 * localStorage) so the server can render the right width on the first paint,
 * with no jump after hydration.
 */
export const SIDEBAR_COOKIE = "cs_sidebar";
export const SIDEBAR_COLLAPSED = "collapsed";
const ONE_YEAR = 60 * 60 * 24 * 365;

export function saveSidebarState(collapsed) {
  document.cookie = `${SIDEBAR_COOKIE}=${
    collapsed ? SIDEBAR_COLLAPSED : "expanded"
  }; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

/** The sidebar docks (and can collapse) from 64rem up; below that it is a rail or drawer. */
export const DESKTOP_QUERY = "(min-width: 64rem)";
export const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;
