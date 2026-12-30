"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/shared/config/site";
import { TypeText } from "@/shared/components/motion/TypeText";
import { BrandMark } from "@/shared/components/brand/BrandMark";
import { fade, fadeUp, staggerContainer } from "@/shared/lib/motion";
import { useSmoothScroll } from "@/shared/providers/SmoothScrollProvider";
import { FOOTER_ABOUT, FOOTER_COLUMNS, SOCIAL_LINKS } from "../data/footerLinks";

/**
 * Reference sequence: the wordmark types itself in, then the copy, the
 * column headings, their links and the social icons cascade in, and the
 * copyright line lands last.
 */
export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();

  const onAnchor = (event, href) => {
    if (!href.startsWith("#") || href === "#") return;
    event.preventDefault();
    scrollTo(href === "#home" ? 0 : href);
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      // the lemon newsletter panel is a hard edge, so 1.5× reads as a full section gap
      className="relative pb-8 pt-[calc(var(--section-space)*1.5)] md:pb-10"
    >
      <div className="container-page">
        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          className="mx-auto grid max-w-[78rem] grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-3 sm:gap-y-10 lg:grid-cols-[1.75fr_1fr_1fr_0.9fr] lg:gap-8"
        >
          <motion.div variants={staggerContainer(0.15)} className="sm:col-span-3 lg:col-span-1">
            <p className="flex items-center gap-[0.3em] text-heading font-bold uppercase text-accent">
              <BrandMark className="size-[1.05em]" />
              <TypeText text={siteConfig.wordmark} stagger={0.04} />
            </p>
            <motion.p variants={fadeUp} className="mt-5 max-w-[31rem] text-body text-fg/70 md:mt-6">
              {FOOTER_ABOUT}
            </motion.p>
            <motion.div
              variants={fade}
              className="mt-6 h-px max-w-[31rem] bg-linear-to-r from-fg/15 via-fg/10 to-transparent"
            />
            <motion.ul variants={staggerContainer(0.1, 0.1)} className="mt-6 flex items-center gap-5">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <motion.li key={label} variants={fadeUp}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="flex text-fg/80 transition-[color,transform] duration-300 hover:-translate-y-0.5 hover:text-accent"
                  >
                    <Icon className="size-[1.35rem]" />
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {FOOTER_COLUMNS.map((column) => (
            <motion.nav key={column.title} variants={staggerContainer(0.1)} aria-label={column.title}>
              <motion.h3 variants={fadeUp} className="text-small font-semibold uppercase tracking-[0.12em]">
                {column.title}
              </motion.h3>
              <ul className="mt-5 space-y-3.5 md:mt-6 md:space-y-4">
                {column.links.map((link) => (
                  <motion.li key={link.label} variants={fadeUp}>
                    <a
                      href={link.href}
                      onClick={(e) => onAnchor(e, link.href)}
                      className="text-body text-fg/65 no-underline transition-colors duration-300 hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          ))}
        </motion.div>

        <motion.div
          variants={fade}
          custom={0.9}
          className="mt-12 h-px md:mx-auto md:mt-14 max-w-[80rem] bg-linear-to-r from-transparent via-fg/25 to-transparent"
        />
        <motion.div
          variants={fade}
          custom={1}
          className="mt-6 text-center text-small text-fg/55"
        >
          <p suppressHydrationWarning>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}
