"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  CircleHelp,
  Clapperboard,
  Gem,
  House,
  LogIn,
  Menu,
  MonitorSmartphone,
  Smile,
  Tv,
  X,
} from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { EASE_OUT } from "@/shared/lib/motion";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { BrandLogo } from "@/shared/components/brand/BrandLogo";
import { ThemeToggle } from "@/shared/components/ui/ThemeToggle";
import { NAV_ITEMS } from "../data/navigation";

const NAV_ICONS = { home: House, movies: Clapperboard, series: Tv, kids: Smile };

const MORE_LINKS = [
  { label: "Plans & pricing", href: "#plans", icon: Gem },
  { label: "Watch on every screen", href: "#devices", icon: MonitorSmartphone },
  { label: "Help & FAQ", href: "#faq", icon: CircleHelp },
];

const noop = () => () => {};
/** true on the client, false during SSR: portals need `document.body`. */
const useIsClient = () => useSyncExternalStore(noop, () => true, () => false);

const panel = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { duration: 0.55, ease: EASE_OUT, staggerChildren: 0.045, delayChildren: 0.12 } },
  exit: { x: "100%", transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } },
};

const item = {
  hidden: { opacity: 0, x: 18 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

/**
 * Small-screen navigation: the burger opens a full-height side drawer from
 * the right. Page scroll is locked while it is open; Esc, the backdrop, the
 * close button or a swipe to the right closes it, and focus returns to the
 * burger.
 */
export function MobileMenu({ active, onSelect, className, buttonClassName = "size-12" }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const closeRef = useRef(null);
  const isClient = useIsClient();
  const { scrollTo, lock, unlock } = useSmoothScroll();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;
    lock();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const button = buttonRef.current;
    const id = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("keydown", onKey);
      unlock();
      button?.focus({ preventScroll: true });
    };
  }, [open, lock, unlock]);

  const go = (event, href, id) => {
    event.preventDefault();
    setOpen(false);
    if (id) onSelect?.(id);
    // wait one frame so the scroll lock is released before scrolling
    requestAnimationFrame(() => scrollTo(href === "#home" ? 0 : href));
  };

  return (
    <div className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className={cn(
          "bubble flex items-center justify-center rounded-full border border-fg/[0.08] bg-surface text-fg [--bubble-size:240%]",
          buttonClassName
        )}
      >
        <Menu className="size-5" />
      </button>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div key="drawer" className="fixed inset-0 z-[160]" initial="hidden" animate="visible" exit="exit">
                <motion.div
                  aria-hidden
                  className="absolute inset-0 bg-black/55 backdrop-blur-sm"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { duration: 0.4, ease: EASE_OUT } },
                    exit: { opacity: 0, transition: { duration: 0.3 } },
                  }}
                  onClick={close}
                />

                <motion.aside
                  id="mobile-menu"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu"
                  variants={panel}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={{ left: 0, right: 0.6 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 90 || info.velocity.x > 500) close();
                  }}
                  data-lenis-prevent
                  className="absolute inset-y-0 right-0 flex w-[min(21.5rem,88vw)] touch-pan-y flex-col overflow-y-auto rounded-l-[2rem] border-l border-fg/[0.08] bg-surface shadow-[-30px_0_80px_-30px_rgb(var(--c-shadow))]"
                >
                  {/* header */}
                  <div className="flex items-center justify-between px-6 pb-2 pt-5">
                    <BrandLogo className="text-[1.15rem]" />
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={close}
                      aria-label="Close menu"
                      className="bubble flex size-11 items-center justify-center rounded-full border border-fg/[0.08] bg-canvas text-fg [--bubble-size:240%]"
                    >
                      <X aria-hidden className="size-5" />
                    </button>
                  </div>

                  <nav aria-label="Main" className="flex-1 px-4 pt-6">
                    <motion.p variants={item} className="px-2 text-caption font-semibold uppercase tracking-[0.14em] text-fg/45">
                      Browse
                    </motion.p>
                    <ul className="mt-3 space-y-1">
                      {NAV_ITEMS.map((nav) => {
                        const Icon = NAV_ICONS[nav.id] ?? House;
                        const current = nav.id === active;
                        return (
                          <motion.li key={nav.id} variants={item}>
                            <a
                              href={nav.href}
                              aria-current={current ? "page" : undefined}
                              onClick={(e) => go(e, nav.href, nav.id)}
                              className={cn(
                                "group flex h-14 items-center gap-3.5 rounded-2xl px-2 text-body font-medium transition-colors duration-300",
                                current ? "bg-canvas text-fg" : "text-fg/70 hover:bg-fg/[0.04] hover:text-fg"
                              )}
                            >
                              <span
                                className={cn(
                                  "flex size-10 items-center justify-center rounded-xl transition-colors duration-300",
                                  current ? "bg-lemon text-ink" : "bg-fg/[0.05] text-fg/70 group-hover:text-fg"
                                )}
                              >
                                <Icon aria-hidden className="size-[1.15rem]" strokeWidth={1.9} />
                              </span>
                              <span className="flex-1">{nav.label}</span>
                              {current ? (
                                <span aria-hidden className="mr-2 size-1.5 rounded-full bg-accent" />
                              ) : (
                                <ChevronRight aria-hidden className="mr-1.5 size-4 text-fg/30" />
                              )}
                            </a>
                          </motion.li>
                        );
                      })}
                    </ul>

                    <motion.div variants={item} className="mx-2 my-5 h-px bg-fg/[0.07]" />

                    <motion.p variants={item} className="px-2 text-caption font-semibold uppercase tracking-[0.14em] text-fg/45">
                      More
                    </motion.p>
                    <ul className="mt-2">
                      {MORE_LINKS.map(({ label, href, icon: Icon }) => (
                        <motion.li key={href} variants={item}>
                          <a
                            href={href}
                            onClick={(e) => go(e, href)}
                            className="flex h-12 items-center gap-3.5 rounded-2xl px-2 text-small font-medium text-fg/65 transition-colors duration-300 hover:bg-fg/[0.04] hover:text-fg"
                          >
                            <span className="flex size-10 items-center justify-center">
                              <Icon aria-hidden className="size-[1.1rem] text-fg/45" strokeWidth={1.8} />
                            </span>
                            {label}
                          </a>
                        </motion.li>
                      ))}
                    </ul>
                  </nav>

                  {/* footer */}
                  <motion.div variants={item} className="space-y-3 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6">
                    <div className="flex items-center justify-between rounded-2xl bg-canvas py-2 pl-4 pr-2">
                      <span className="text-small font-medium text-fg/70">Appearance</span>
                      <ThemeToggle className="size-10 md:size-10" />
                    </div>
                    <a
                      href="#newsletter"
                      onClick={(e) => go(e, "#newsletter")}
                      className="bubble flex h-14 items-center justify-center gap-2 rounded-2xl bg-lemon text-body font-semibold text-ink [--bubble-fill:var(--color-fg)] [--bubble-text:var(--color-canvas)]"
                    >
                      <LogIn aria-hidden className="size-[1.1rem]" />
                      Login
                    </a>
                  </motion.div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
