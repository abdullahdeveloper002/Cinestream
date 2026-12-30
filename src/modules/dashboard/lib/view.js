/**
 * Grid or list ("linear") layout for title collections. One choice for the
 * whole dashboard, kept in a cookie so the server renders it on first paint.
 */
export const VIEW_COOKIE = "cs_view";
export const VIEW_MODES = ["grid", "list"];
const ONE_YEAR = 60 * 60 * 24 * 365;

export const readViewMode = (value) => (value === "list" ? "list" : "grid");

export function saveViewMode(view) {
  document.cookie = `${VIEW_COOKIE}=${view}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}
