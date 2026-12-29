"use client";

import { useActiveSection } from "../hooks/useActiveSection";
import { Navbar } from "./Navbar";
import { StickyNav } from "./StickyNav";

/** Owns the active-section state shared by the in-flow and sticky navbars. */
export function SiteHeader() {
  const [active, setActive] = useActiveSection("home");

  return (
    <>
      <Navbar active={active} onSelect={setActive} />
      <StickyNav active={active} onSelect={setActive} />
    </>
  );
}
