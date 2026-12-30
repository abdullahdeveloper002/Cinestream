"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";

/**
 * Intro choreography (mirrors the reference video):
 *   "splash"  → big yellow wordmark centred on an empty screen
 *   "reveal"  → wordmark flies into the navbar, nav unrolls, hero cards rise,
 *               headline types in word by word
 *   "done"    → page unlocked for scrolling
 */
export const INTRO_TIMING = {
  splash: 2000, // ms: mark draws (0.25s), letters rise (0.6s→1.7s), logo holds still
  reveal: 1800, // ms of the reveal choreography before scroll unlocks
};

const IntroContext = createContext({ stage: "done", revealed: true, done: true });

export function IntroProvider({ children }) {
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState("splash");
  const { lock, unlock } = useSmoothScroll();

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    if (reduceMotion) {
      const id = setTimeout(() => setStage("done"), 0);
      return () => clearTimeout(id);
    }

    lock();
    let unlocked = false;
    const release = () => {
      if (unlocked) return;
      unlocked = true;
      unlock();
    };

    const toReveal = setTimeout(() => setStage("reveal"), INTRO_TIMING.splash);
    const toDone = setTimeout(() => {
      setStage("done");
      release();
    }, INTRO_TIMING.splash + INTRO_TIMING.reveal);

    return () => {
      clearTimeout(toReveal);
      clearTimeout(toDone);
      release();
    };
  }, [reduceMotion, lock, unlock]);

  const value = useMemo(
    () => ({ stage, revealed: stage !== "splash", done: stage === "done" }),
    [stage]
  );

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export const useIntro = () => useContext(IntroContext);
