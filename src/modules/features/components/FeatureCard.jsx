"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/shared/lib/motion";
import { FeatureIcon } from "./FeatureIcon";

// Reference: each card surface fades up, then its icon → title → copy
// appear one after another (~0.3s apart).
const card = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const content = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.3, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

export function FeatureCard({ feature }) {
  return (
    <motion.li variants={card} className="list-none">
      <motion.article
        variants={content}
        className="flex h-full flex-col items-center rounded-card border border-fg/[0.06] bg-surface px-6 py-10 text-center transition-colors duration-500 hover:bg-surface-2 md:px-8 md:py-12"
      >
        <motion.div variants={item}>
          <FeatureIcon id={feature.id} />
        </motion.div>
        <motion.h3 variants={item} className="mt-6 text-heading font-semibold md:mt-7">
          {feature.title}
        </motion.h3>
        <motion.p variants={item} className="mt-3 max-w-[17rem] text-small text-fg/65 md:text-body">
          {feature.description}
        </motion.p>
      </motion.article>
    </motion.li>
  );
}
