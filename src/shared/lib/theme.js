/**
 * Theme store. The active theme lives on <html data-theme> (so CSS can
 * react before React hydrates) and is persisted in localStorage.
 * Dark is the brand default; light is opt-in.
 */

export const THEMES = ["dark", "light"];
export const DEFAULT_THEME = "dark";
const STORAGE_KEY = "cinestream-theme";
const EVENT = "cinestream:theme";

/**
 * Runs inline in <head> before first paint, so a saved light theme never
 * flashes dark. Keep it tiny and dependency-free.
 */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export function getTheme() {
  if (typeof document === "undefined") return DEFAULT_THEME;
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // private mode: the choice just won't persist
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeTheme(callback) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback); // other tabs
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
