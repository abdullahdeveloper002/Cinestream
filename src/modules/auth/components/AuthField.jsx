"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, Eye, EyeOff } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";

/**
 * Labelled input with an accent focus ring and an inline
 * error that slides open under the field. `type="password"` adds a
 * show / hide toggle. `aside` renders on the label row (e.g. "Forgot?").
 */
export function AuthField({
  label,
  type = "text",
  error,
  aside,
  className,
  children,
  ...inputProps
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const [reveal, setReveal] = useState(false);
  const isPassword = type === "password";

  return (
    <div className={className}>
      <div className="mb-1.5 short:mb-1 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-small font-medium text-fg/80">
          {label}
        </label>
        {aside}
      </div>

      <div
        className={cn(
          "group flex h-12 short:h-10.5 items-center gap-3 rounded-xl border bg-[var(--field-bg,var(--color-surface))] px-4 transition-[border-color,box-shadow,background-color] duration-300",
          error
            ? "border-red-400/70 shadow-[0_0_0_4px_rgb(248_113_113/0.12)]"
            : "border-fg/[0.09] hover:border-fg/[0.16] focus-within:border-accent/60 focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-accent)_14%,transparent)]",
        )}
      >
        <input
          id={id}
          type={isPassword && reveal ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-body text-fg placeholder:text-fg/35 focus:outline-none"
          {...inputProps}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? "Hide password" : "Show password"}
            aria-pressed={reveal}
            className="-mr-2.5 flex size-9 shrink-0 items-center justify-center rounded-lg text-fg/45 hover:bg-fg/[0.05] hover:text-fg"
          >
            {reveal ? (
              <EyeOff aria-hidden className="size-[1.1rem]" />
            ) : (
              <Eye aria-hidden className="size-[1.1rem]" />
            )}
          </button>
        ) : null}
      </div>

      {children}

      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="error"
            id={errorId}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <span className="flex items-start gap-1.5 pt-1.5 text-caption text-red-400">
              <CircleAlert aria-hidden className="size-3.5 shrink-0" />
              {error}
            </span>
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
