"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import Lenis from "lenis";

const easeInOutQuart = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

const SmoothScrollContext = createContext({
  getLenis: () => null,
  scrollTo: () => {},
  lock: () => {},
  unlock: () => {},
});

/**
 * App-wide inertia scrolling (Lenis). Falls back to native scrolling when the
 * user prefers reduced motion. Exposes `scrollTo` for anchor navigation and
 * `lock`/`unlock` so the intro sequence can freeze the page.
 *
 * The instance lives in a ref: nothing needs to re-render when it is created,
 * and the context value stays referentially stable.
 */
export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const locks = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    // Softer inertia than the default (lerp 0.1); in-page anchors glide too.
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.3,
      anchors: { offset: -24, duration: 1.4 },
    });
    if (locks.current > 0) instance.stop();
    lenisRef.current = instance;

    return () => {
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target, options = {}) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { offset: -24, duration: 1.4, easing: easeInOutQuart, ...options });
      return;
    }
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView?.({ behavior: "smooth", block: "start" });
  }, []);

  const lock = useCallback(() => {
    locks.current += 1;
    document.documentElement.classList.add("is-locked");
    lenisRef.current?.stop();
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      document.documentElement.classList.remove("is-locked");
      lenisRef.current?.start();
    }
  }, []);

  const value = useMemo(
    () => ({ getLenis: () => lenisRef.current, scrollTo, lock, unlock }),
    [scrollTo, lock, unlock]
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export const useSmoothScroll = () => useContext(SmoothScrollContext);
