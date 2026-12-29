"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";
import { staggerContainer } from "@/shared/lib/motion";
import { BILLING, PLANS, PLANS_COPY } from "../data/plans";
import { BillingToggle } from "./BillingToggle";
import { PlanCard } from "./PlanCard";

export function PlansSection() {
  const [billing, setBilling] = useState(BILLING[0].id);

  return (
    <section id="plans" className="section-y relative">
      <div className="container-page">
        <SectionHeading title={PLANS_COPY.title} subtitle={PLANS_COPY.subtitle} />

        <div className="mt-8 flex justify-center md:mt-10">
          <BillingToggle options={BILLING} value={billing} onChange={setBilling} />
        </div>

        <motion.ul
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mt-10 grid max-w-[30rem] gap-4 md:mt-14 md:gap-5 lg:mt-20 lg:max-w-[72rem] lg:grid-cols-3 lg:gap-6 lg:pb-6"
        >
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} billing={billing} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
