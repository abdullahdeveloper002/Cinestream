"use client";

import { MotionConfig } from "framer-motion";

/** Honour the OS "reduce motion" setting across every Framer animation. */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
