"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { Button } from "@/shared/components/ui/Button";
import { CurvedSurface } from "@/shared/components/shape/CurvedSurface";

const card = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE_OUT } },
};

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } },
};

const row = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

const formatPrice = (value) => `$${value.toFixed(2)}`;

/**
 * One pricing tier. The featured tier is the lemon "bent screen" surface
 * (same shape as the newsletter panel). The others are quiet dark cards.
 */
export function PlanCard({ plan, billing }) {
  const { featured } = plan;
  const yearly = billing === "yearly";
  const perMonth = yearly ? plan.price.yearly / 12 : plan.price.monthly;

  return (
    <motion.li variants={card} className={cn("list-none", featured && "order-first lg:order-none lg:-my-7")}>
      <CurvedSurface
        radius={28}
        dipTop={featured ? 14 : 0}
        className={cn(
          "flex h-full flex-col p-6 sm:p-8",
          featured && "lg:px-9 lg:py-12 lg:shadow-[0_40px_80px_-40px_rgb(var(--c-shadow))]",
          featured ? "bg-lemon text-ink" : "border border-fg/[0.06] bg-surface text-fg"
        )}
      >
        <div className="flex items-center justify-between gap-3 pt-2">
          <h3 className="text-heading font-semibold">{plan.name}</h3>
          {plan.badge ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-caption font-semibold text-lemon">
              <Sparkles aria-hidden className="size-3.5" />
              {plan.badge}
            </span>
          ) : null}
        </div>
        <p className={cn("mt-2 text-small", featured ? "text-ink/70" : "text-fg/60")}>{plan.tagline}</p>

        <div className="mt-6 flex items-end gap-1.5 md:mt-8">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${billing}-${perMonth}`}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="block text-[2.6rem] font-bold leading-none tracking-[-0.04em] sm:text-5xl"
              >
                {formatPrice(perMonth)}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className={cn("pb-1 text-small", featured ? "text-ink/60" : "text-fg/50")}>/ month</span>
        </div>
        <p className={cn("mt-2 h-5 text-caption", featured ? "text-ink/60" : "text-fg/50")}>
          {yearly ? `Billed ${formatPrice(plan.price.yearly)} once a year` : "Billed monthly, cancel any time"}
        </p>

        <div className={cn("my-6 h-px md:my-7", featured ? "bg-ink/10" : "bg-fg/[0.07]")} />

        <motion.ul variants={list} className="flex-1 space-y-3.5">
          {plan.features.map((feature) => (
            <motion.li key={feature} variants={row} className="flex items-start gap-3 text-small">
              <span
                className={cn(
                  "mt-px flex size-5 shrink-0 items-center justify-center rounded-full",
                  featured ? "bg-ink text-lemon" : "bg-accent/15 text-accent"
                )}
              >
                <Check aria-hidden className="size-3" strokeWidth={3} />
              </span>
              <span className={featured ? "text-ink/85" : "text-fg/80"}>{feature}</span>
            </motion.li>
          ))}
        </motion.ul>

        <Button
          href={`/signup?plan=${plan.id}`}
          variant={featured ? "ink" : "outline"}
          size="lg"
          className="mt-8 w-full"
          aria-label={`${plan.cta}: ${plan.name} plan`}
        >
          {plan.cta}
        </Button>
      </CurvedSurface>
    </motion.li>
  );
}
