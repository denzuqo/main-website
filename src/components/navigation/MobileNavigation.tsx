"use client";

import { NAVIGATION_ITEMS } from "@/data/navigation";
import { useLanguage } from "@/lib/language-context";

/**
 * Mobile hamburger toggle button + slide-down menu panel.
 *
 * Split into two named exports (rather than one component) because in the
 * source markup the toggle button lives inside `<nav>` while the menu
 * panel is a sibling block *after* `</nav>` (so it lays out full-width
 * below the nav bar, not as a flex item inside it). Both share the same
 * open/close state, owned by the parent `<Header>`.
 */

interface MobileMenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function MobileMenuToggle({ isOpen, onToggle }: MobileMenuToggleProps) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onToggle}
      className="mobile-menu-toggle flex h-9 w-9 shrink-0 items-center justify-center border border-line md:hidden"
      aria-label={t.a11y.toggleNav}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
    >
      <span className="hamburger-icon" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </button>
  );
}

interface MobileMenuPanelProps {
  isOpen: boolean;
  onLinkClick: () => void;
}

export function MobileMenuPanel({ isOpen, onLinkClick }: MobileMenuPanelProps) {
  const { t } = useLanguage();

  return (
    <div
      id="mobile-menu"
      className={`mobile-menu border-t border-line bg-white/[.98] backdrop-blur-[30px] md:hidden${
        isOpen ? " is-open" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6 lg:px-8">
        {NAVIGATION_ITEMS.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onLinkClick}
            className={`mobile-nav-link py-3 text-[11px] font-semibold uppercase tracking-[.08em] text-ink/65 transition hover:text-accent${
              index < NAVIGATION_ITEMS.length - 1 ? " border-b border-line" : ""
            }`}
          >
            {t.nav[item.labelKey]}
          </a>
        ))}
      </div>
    </div>
  );
}
