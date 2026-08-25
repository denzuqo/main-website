"use client";

/**
 * Back-to-top button. Client Component: needs scroll-position tracking and
 * a click handler, matching the source's `#back-to-top` behavior exactly
 * (visible after 400px of scroll, smooth-scrolls to top on click).
 */

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { ChevronUpIcon } from "@/components/ui/icons";

export function BackToTop() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleBackToTop = () => {
      setIsVisible(window.scrollY > 400);
    };

    toggleBackToTop();
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    return () => window.removeEventListener("scroll", toggleBackToTop);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`back-to-top flex h-11 w-11 items-center justify-center rounded-none border border-accent bg-white/[.92] text-accent backdrop-blur-[30px] shadow-soft transition hover:bg-white${
        isVisible ? " is-visible" : ""
      }`}
      aria-label={t.a11y.backToTop}
    >
      <ChevronUpIcon className="h-4 w-4" />
    </button>
  );
}
