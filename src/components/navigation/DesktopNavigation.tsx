"use client";

import { NAVIGATION_ITEMS } from "@/data/navigation";
import { useLanguage } from "@/lib/language-context";

/** Desktop primary navigation links (hidden below md, per source). */
export function DesktopNavigation() {
  const { t } = useLanguage();

  return (
    <div className="hidden items-center gap-8 md:flex">
      {NAVIGATION_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="nav-link text-[11px] font-semibold uppercase tracking-[.08em] text-ink/65 transition hover:text-accent"
        >
          {t.nav[item.labelKey]}
        </a>
      ))}
    </div>
  );
}
