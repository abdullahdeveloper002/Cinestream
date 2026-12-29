"use client";

import { motion } from "framer-motion";
import { CalendarDays, Clock, Globe } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";

const META = [
  { key: "length", label: "length", icon: Clock },
  { key: "year", label: "Year", icon: CalendarDays },
  { key: "language", label: "Language", icon: Globe },
];

/** "length · Year · Language" strip on the featured hero card. */
export function SlideMeta({ slide, className }) {
  return (
    <ul className={cn("flex items-center", className)}>
      {META.map(({ key, label, icon: Icon }, i) => (
        <motion.li
          key={key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6, transition: { duration: 0.2 } }}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.25 + i * 0.08 }}
          className={cn("flex items-center gap-2.5 px-3 lg:px-4", i > 0 && "border-l border-white/25")}
        >
          <Icon className="size-5 shrink-0 lg:size-6" strokeWidth={1.6} aria-hidden />
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] text-white/70">{label}</span>
            <span className="text-sm font-medium lg:text-[15px]">{slide[key]}</span>
          </span>
        </motion.li>
      ))}
    </ul>
  );
}
