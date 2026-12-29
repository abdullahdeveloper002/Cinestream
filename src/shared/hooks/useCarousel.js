"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Index state for looping carousels, with optional autoplay that resets
 * whenever the user navigates (so it never jumps right after an interaction).
 * `onChange` fires on every navigation (user or autoplay).
 */
export function useCarousel(length, { initial = 0, autoplay = false, interval = 5000, onChange } = {}) {
  const [index, setIndex] = useState(initial);
  const [paused, setPaused] = useState(false);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const goTo = useCallback(
    (i) => {
      setIndex(((i % length) + length) % length);
      onChangeRef.current?.();
    },
    [length]
  );
  const next = useCallback(() => {
    setIndex((i) => (i + 1) % length);
    onChangeRef.current?.();
  }, [length]);
  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + length) % length);
    onChangeRef.current?.();
  }, [length]);

  useEffect(() => {
    if (!autoplay || paused || length < 2) return undefined;
    const id = setTimeout(next, interval);
    return () => clearTimeout(id);
  }, [autoplay, paused, interval, next, index, length]);

  return { index, goTo, next, prev, paused, setPaused };
}
