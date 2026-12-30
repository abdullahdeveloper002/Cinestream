"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BrandLogo } from "@/shared/components/brand/BrandLogo";
import { GrowButton } from "@/shared/components/ui/GrowButton";
import { ThemeToggle } from "@/shared/components/ui/ThemeToggle";
import { cn } from "@/shared/lib/cn";
import { EASE_IN_OUT } from "@/shared/lib/motion";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { BRAND_LAYOUT_ID, useIntro } from "@/modules/intro";
import { NavPill } from "./NavPill";
import { SearchButton } from "./SearchButton";
import { MobileMenu } from "./MobileMenu";

/**
 * Reveal timeline (seconds after the splash hands over), from the reference:
 *   0.00  logo starts gliding to the corner (1s)
 *   0.15  nav pill: dot → circle → full width
 *   1.00  search disc pops (theme toggle right after)
 *   1.10  Login: dot → pill, label types in
 */
export const NAV_TIMING = { pill: 0.15, search: 1.0, login: 1.1 };

/** The in-flow header at the top of the hero. */
export function Navbar({ active, onSelect }) {
  const router = useRouter();
  const { revealed, done } = useIntro();
  const { scrollTo } = useSmoothScroll();

  return (
    // Sits above the fading splash backdrop while the logo flies in.
    <header className={cn("relative", done ? "z-40" : "z-[100]")}>
      <div className="container-page flex h-24 items-center justify-between gap-4 md:h-28">
        <a
          href="#home"
          aria-label="CineStream home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          className="hit-area flex shrink-0 text-[1.2rem] md:w-44 md:text-[1.3rem] lg:w-48 xl:w-[17rem]"
        >
          {/* Placeholder keeps layout stable until the splash hands the logo over. */}
          {revealed ? (
            <BrandLogo layoutId={BRAND_LAYOUT_ID} transition={{ duration: 1, ease: EASE_IN_OUT }} />
          ) : (
            <BrandLogo className="invisible" />
          )}
        </a>

        <NavPill
          groupId="nav-main"
          active={active}
          onSelect={onSelect}
          play={revealed}
          grow
          delay={NAV_TIMING.pill}
          className="hidden md:block"
        />

        <div className="flex items-center justify-end gap-2.5 md:w-44 lg:w-48 xl:w-[17rem]">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={revealed ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 20, delay: NAV_TIMING.search }}
          >
            <SearchButton />
          </motion.div>
          <motion.div
            className="hidden md:block"
            initial={{ scale: 0, opacity: 0 }}
            animate={revealed ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 20, delay: NAV_TIMING.search + 0.08 }}
          >
            <ThemeToggle />
          </motion.div>
          <div className="hidden xl:block">
            <GrowButton
              label="Login"
              variant="dark"
              onClick={() => router.push("/login")}
              play={revealed}
              delay={NAV_TIMING.login}
              buttonClassName="h-14 w-32 px-0 font-medium"
            />
          </div>
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: revealed ? 1 : 0 }}
            transition={{ delay: NAV_TIMING.search }}
          >
            <MobileMenu active={active} onSelect={onSelect} />
          </motion.div>
        </div>
      </div>
    </header>
  );
}
