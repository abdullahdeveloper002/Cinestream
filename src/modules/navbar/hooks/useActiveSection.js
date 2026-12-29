"use client";

import { useEffect, useState } from "react";
import { SECTION_TO_NAV } from "../data/navigation";

/** Highlights the nav item whose section currently crosses the viewport centre. */
export function useActiveSection(initial = "home") {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    const sections = Object.keys(SECTION_TO_NAV)
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(SECTION_TO_NAV[hit.target.id] ?? initial);
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [initial]);

  return [active, setActive];
}
