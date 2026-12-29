"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { GrowPill, growEnd } from "@/shared/components/motion/GrowPill";
import { useTypewriter } from "@/shared/hooks/useTypewriter";

const PLACEHOLDER = "Your Email Here";
const GROW = 0.9;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MESSAGES = {
  error: "Please enter a valid email address.",
  success: "You're in! Check your inbox for a welcome note.",
};

/**
 * Dark pill input with a lemon submit disc.
 * idle → loading → success, with inline validation and live announcements.
 *
 * Entrance (reference): the submit disc appears first, the dark pill
 * stretches open from its centre, then the placeholder types itself in.
 */
export function SubscribeForm({ onSubscribe, play = true, delay = 0 }) {
  const inputId = useId();
  const messageId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const placeholder = useTypewriter(PLACEHOLDER, { play, delay: growEnd(delay, GROW) - 0.2, speed: 55 });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "loading") return;
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await (onSubscribe?.(email.trim()) ?? new Promise((r) => setTimeout(r, 1100)));
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  const Icon = status === "loading" ? Loader2 : status === "success" ? Check : ArrowUpRight;

  return (
    <form onSubmit={handleSubmit} noValidate className="relative w-full">
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <motion.div
        animate={status === "error" ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
      >
      <GrowPill
        mode="fill"
        play={play}
        delay={delay}
        duration={GROW}
        className={cn(
          "rounded-full bg-ink ring-[3px] transition-shadow",
          status === "error" ? "ring-red-500/70" : "ring-ink focus-within:ring-ink/40"
        )}
        contentClassName="flex h-16 items-center px-1.5"
      >
        {/* shrinks to nothing while collapsed, so only the submit disc shows */}
        <div className="h-full min-w-0 flex-1 overflow-hidden">
        <input
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle" && status !== "loading") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={messageId}
          className="h-full w-full bg-transparent pl-[1.35rem] pr-3 text-small text-white placeholder:text-white/70 sm:text-body focus:outline-none"
        />
        </div>
        <motion.button
          type="submit"
          aria-label="Subscribe"
          disabled={status === "loading"}
          whileTap={{ scale: 0.92 }}
          className="bubble group flex size-[3.25rem] shrink-0 items-center justify-center rounded-full bg-lemon text-ink ring-2 ring-ink [--bubble-fill:#fff] [--bubble-size:240%]"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={status === "loading" ? "loading" : status === "success" ? "success" : "idle"}
              initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.4, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.25 }}
              className="flex"
            >
              <Icon
                className={cn(
                  "size-5 transition-transform duration-300",
                  status === "loading" && "animate-spin",
                  status === "idle" && "group-hover:rotate-45"
                )}
                strokeWidth={1.8}
              />
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </GrowPill>
      </motion.div>

      <div id={messageId} aria-live="polite" className="absolute left-7 top-full mt-2 h-5">
        <AnimatePresence>
          {(status === "error" || status === "success") && (
            <motion.p
              key={status}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className={cn("text-small font-medium", status === "error" ? "text-red-700" : "text-ink/80")}
            >
              {MESSAGES[status]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
