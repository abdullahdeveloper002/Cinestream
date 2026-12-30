"use client";

import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";

/** Stagger container + item variants shared by both auth forms. */
export const formStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

export const formItem = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
};

/** Title + subtitle at the top of a form. */
export function FormIntro({ title, subtitle, subtitleClassName }) {
  return (
    <motion.header
      variants={formItem}
      className="flex flex-col items-center text-center"
    >
      <h1 className="text-[clamp(1.875rem,1.5rem+0.9vw,2.375rem)] font-semibold leading-[1.1] tracking-[-0.03em] short:text-[1.75rem]">
        {title}
      </h1>
      <p
        className={cn(
          "mt-2.5 text-body text-fg/55 short:mt-1.5 short:text-small",
          subtitleClassName,
        )}
      >
        {subtitle}
      </p>
    </motion.header>
  );
}

/** Hairline "or" divider between the social button and the email fields. */
export function OrDivider({ children = "or" }) {
  return (
    <motion.div
      variants={formItem}
      className="flex items-center gap-4"
      role="separator"
      aria-label={children}
    >
      <span aria-hidden className="h-px flex-1 bg-fg/[0.1]" />
      <span
        aria-hidden
        className="text-caption font-medium uppercase tracking-[0.16em] text-fg/40"
      >
        {children}
      </span>
      <span aria-hidden className="h-px flex-1 bg-fg/[0.1]" />
    </motion.div>
  );
}
