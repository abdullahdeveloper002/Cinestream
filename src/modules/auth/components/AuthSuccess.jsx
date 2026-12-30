"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE_OUT } from "@/shared/lib/motion";

/** Replaces the form once it is submitted: a self-drawing check and a way on. */
export function AuthSuccess({
  title,
  text,
  name,
  href = "/dashboard",
  cta = "Go to dashboard",
}) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className="flex flex-col items-center text-center"
    >
      <motion.span
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
        className="flex size-20 items-center justify-center rounded-full bg-lemon text-ink shadow-[0_20px_50px_-20px_rgb(var(--c-shadow))] ring-8 ring-lemon/15"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-9"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.35 }}
          />
        </svg>
      </motion.span>

      <h1 className="mt-7 text-title font-semibold">{title}</h1>
      <p className="mt-3 max-w-[22rem] text-body text-fg/65">
        {name ? <span className="font-semibold text-fg">{name}, </span> : null}
        {text}
      </p>

      <Link
        href={href}
        className="bubble group mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-lemon text-body font-semibold text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)] [--bubble-size:180%]"
      >
        {cta}
        <ArrowRight
          aria-hidden
          className="size-[1.1rem] transition-transform duration-300 group-hover:translate-x-0.5"
        />
      </Link>
    </motion.div>
  );
}
