"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { EASE_OUT } from "@/shared/lib/motion";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";

/**
 * Wraps each dashboard page (via the route's template.js, which remounts on
 * every navigation): starts the new page at the top and fades it in.
 */
export function PageTransition({ children }) {
  const { getLenis } = useSmoothScroll();

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [getLenis]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
