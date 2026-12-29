"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";
import { Button } from "@/shared/components/ui/Button";
import { Reveal } from "@/shared/components/motion/Reveal";
import { staggerContainer } from "@/shared/lib/motion";
import { FAQ_COPY, FAQS } from "../data/faqs";
import { FaqItem } from "./FaqItem";

export function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section id="faq" className="section-y relative">
      <div className="container-page grid items-start gap-10 md:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <SectionHeading align="left" title={FAQ_COPY.title} subtitle={FAQ_COPY.subtitle} />

          <Reveal
            delay={0.5}
            className="mt-8 hidden rounded-card border border-fg/[0.06] bg-surface p-7 md:mt-10 lg:block"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-tile text-tile-fg">
              <MessageCircle aria-hidden className="size-5" strokeWidth={1.8} />
            </span>
            <p className="mt-5 text-heading font-semibold">Still curious?</p>
            <p className="mt-2 text-small text-fg/60">
              Our support team answers within a few minutes, every day of the year.
            </p>
            <Button href="#newsletter" className="mt-5">
              Contact support
            </Button>
          </Reveal>
        </div>

        <motion.ul
          variants={staggerContainer(0.08, 0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-3"
        >
          {FAQS.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() => setOpenId((current) => (current === item.id ? null : item.id))}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
