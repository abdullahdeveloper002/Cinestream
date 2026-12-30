"use client";

import { motion } from "framer-motion";
import { Download, MonitorPlay } from "lucide-react";
import { SectionHeading } from "@/shared/components/ui/SectionHeading";
import { Button } from "@/shared/components/ui/Button";
import { fadeUp, staggerContainer } from "@/shared/lib/motion";
import { DEVICES, DEVICES_COPY } from "../data/devices";
import { DevicesShowcase } from "./DevicesShowcase";

export function DevicesSection() {
  return (
    <section id="devices" className="section-y relative overflow-hidden">
      <div className="container-page grid items-center gap-12 md:gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading align="left" title={DEVICES_COPY.title} subtitle={DEVICES_COPY.subtitle} />

          <motion.ul
            variants={staggerContainer(0.1, 0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 md:mt-10 lg:grid-cols-2"
          >
            {DEVICES.map(({ id, label, note, icon: Icon }) => (
              <motion.li
                key={id}
                variants={fadeUp}
                className="flex items-center gap-3 rounded-[1.25rem] border border-fg/[0.06] bg-surface p-4 sm:block sm:p-5 lg:flex"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-tile text-tile-fg">
                  <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                </span>
                <span className="block min-w-0 sm:mt-3 lg:mt-0">
                  <span className="block text-small font-semibold">{label}</span>
                  <span className="mt-0.5 block text-caption text-fg/55">{note}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={fadeUp}
            custom={0.5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            className="mt-8 grid gap-3 sm:flex sm:flex-wrap md:mt-10"
          >
            <Button href="#plans" size="lg" className="w-full sm:w-auto">
              <Download aria-hidden className="size-4" />
              Download the app
            </Button>
            <Button href="#popular" variant="outline" size="lg" className="w-full sm:w-auto">
              <MonitorPlay aria-hidden className="size-4" />
              Watch on web
            </Button>
          </motion.div>
        </div>

        <DevicesShowcase />
      </div>
    </section>
  );
}
