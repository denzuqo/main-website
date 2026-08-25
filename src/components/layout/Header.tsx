"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { DesktopNavigation } from "@/components/navigation/DesktopNavigation";
import {
  MobileMenuPanel,
  MobileMenuToggle,
} from "@/components/navigation/MobileNavigation";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";
import { HeaderSpacer } from "@/components/layout/HeaderSpacer";

/**
 * Fixed site header: logo/home link, desktop nav, language switcher, and
 * mobile menu toggle + panel. Rendered together with `<HeaderSpacer>` so
 * callers only need one import.
 */
export function Header() {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-line bg-white/[.92] backdrop-blur-[30px]">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
          aria-label={t.a11y.primaryNav}
        >
          <a href="#top" className="flex items-center gap-3" aria-label={t.a11y.home}>
            <span
              className="flex h-9 w-9 items-center justify-center rounded-none bg-accent text-sm font-bold text-white"
              aria-hidden="true"
            >
              D
            </span>
            <span className="display text-[11px] font-bold uppercase tracking-[.12em]">
              denzuqo
            </span>
          </a>

          <DesktopNavigation />

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <MobileMenuToggle
              isOpen={isMobileMenuOpen}
              onToggle={() => setIsMobileMenuOpen((open) => !open)}
            />
          </div>
        </nav>

        <MobileMenuPanel
          isOpen={isMobileMenuOpen}
          onLinkClick={() => setIsMobileMenuOpen(false)}
        />
      </header>

      <HeaderSpacer />
    </>
  );
}
