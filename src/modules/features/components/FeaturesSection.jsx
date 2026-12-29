"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";
import { staggerContainer } from "@/shared/lib/motion";
import { FEATURES, FEATURES_COPY } from "../data/features";
import { FeatureCard } from "./FeatureCard";

export function FeaturesSection() {
  return (
    <section id="features" className="section-y relative">
      <div className="container-page">
        <SectionHeading title={FEATURES_COPY.title} subtitle={FEATURES_COPY.subtitle} />

        <motion.ul
          variants={staggerContainer(0.2, 0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto mt-10 grid max-w-[80rem] gap-4 sm:grid-cols-3 md:mt-14 md:gap-5 lg:gap-6"
        >
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
