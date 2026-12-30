"use client";

import Link from "next/link";
import { BrandLogo } from "@/shared/components/brand/BrandLogo";
import { ThemeToggle } from "@/shared/components/ui/ThemeToggle";
import { AuthBackdrop } from "./AuthBackdrop";

/**
 * Shared frame for /login and /signup (it lives in the route group's layout,
 * so the backdrop keeps playing while you switch between the two).
 * One centred card over dimmed, full page artwork; logo top left, theme
 * toggle top right.
 */
export function AuthShell({ children }) {
  return (
    <div className="auth-shell relative isolate flex min-h-dvh flex-col">
      <AuthBackdrop />

      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 p-4 sm:p-6">
        <Link href="/" aria-label="CineStream home" className="text-[1.1rem]">
          <BrandLogo className="text-[#fcf6a1]" />
        </Link>
        <ThemeToggle className="size-10 md:size-10" />
      </header>

      <main className="flex flex-1 items-center justify-center px-3 pb-8 pt-20 sm:px-6 sm:py-16 short:py-12">
        {/* The fields inside switch to the canvas tone (via --field-bg) so
            they still read as inputs on the card's surface. */}
        <div className="w-full max-w-[27rem] rounded-[1.75rem] border border-fg/[0.08] bg-surface/95 p-6 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)] backdrop-blur-xl [--field-bg:var(--color-canvas)] sm:p-9 short:p-7">
          {children}
        </div>
      </main>
    </div>
  );
}
