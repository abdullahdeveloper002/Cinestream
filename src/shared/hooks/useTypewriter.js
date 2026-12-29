"use client";

import { useEffect, useState } from "react";

/** Returns `text` revealed one character at a time once `play` turns true. */
export function useTypewriter(text, { play = true, delay = 0, speed = 55 } = {}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!play) return undefined;
    let interval;
    const start = setTimeout(() => {
      let i = 0;
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, delay * 1000);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [play, text, delay, speed]);

  return text.slice(0, count);
}
