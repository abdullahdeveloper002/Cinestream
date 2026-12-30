"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/shared/lib/motion";
import { useDashboard } from "../context/DashboardContext";
import { Spotlight } from "../components/Spotlight";
import {
  Browse,
  ContinueWatching,
  MyList,
  TopTen,
} from "../components/Sections";
import { ComingSoon, UpNext, WeekStats } from "../components/SideRail";

const rise = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT, delay: 0.08 * i },
  }),
};

/**
 * Signed-in home: spotlight and rows in the main column, activity panels in
 * a sticky right rail from xl. Below xl the panels slot in after Continue
 * watching.
 */
export function HomeView() {
  return (
    <>
      <Greeting />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-12 xl:grid-cols-[minmax(0,1fr)_21rem]">
        {/* below xl this wrapper dissolves (display: contents) so the activity
            panels can sit right after Continue watching */}
        <div className="contents xl:block xl:min-w-0 xl:space-y-12">
          <motion.div
            variants={rise}
            initial="hidden"
            animate="visible"
            custom={1}
            className="max-xl:order-1"
          >
            <Spotlight />
          </motion.div>
          <motion.div
            variants={rise}
            initial="hidden"
            animate="visible"
            custom={2}
            className="max-xl:order-2"
          >
            <ContinueWatching />
          </motion.div>
          <Reveal className="max-xl:order-4">
            <TopTen />
          </Reveal>
          <Reveal className="max-xl:order-5">
            <MyList />
          </Reveal>
          <Reveal className="max-xl:order-6">
            <Browse />
          </Reveal>
        </div>
        <motion.aside
          variants={rise}
          initial="hidden"
          animate="visible"
          custom={3}
          aria-label="Your activity"
          className="grid grid-cols-[minmax(0,1fr)] content-start gap-4 max-xl:order-3 md:grid-cols-2 xl:sticky xl:top-22 xl:grid-cols-1 xl:self-start"
        >
          <WeekStats className="md:col-span-2 xl:col-span-1" />
          <UpNext />
          <ComingSoon />
        </motion.aside>
      </div>
    </>
  );
}

function Reveal({ children, className }) {
  return (
    <motion.div
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="visible"
      // "some" + a margin, not a ratio: a tall section on a short phone can
      // never show 15% of itself at once, so a ratio would never fire
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </motion.div>
  );
}

function Greeting() {
  const { user } = useDashboard();
  return (
    <motion.div
      variants={rise}
      initial="hidden"
      animate="visible"
      className="mb-6 mt-2 lg:mb-8"
    >
      <h1 className="text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em]">
        Welcome back,{" "}
        <span className="text-accent">{user.name.split(" ")[0]}</span>
      </h1>
      <p className="mt-1 text-body text-fg/55">
        New episodes landed while you were away. Here is what is waiting for
        you.
      </p>
    </motion.div>
  );
}
