"use client";

import { useLanguage } from "@/lib/language-context";
import { MARQUEE_ITEMS } from "@/data/marquee";

/**
 * Infinite horizontal marquee of technology labels.
 *
 * The source repeats the 6-item label set 4 times in the markup (1 visible
 * "real" copy + 3 `aria-hidden` duplicates) so the CSS `animate-marquee`
 * translateX loop always has enough width to appear seamless on wide
 * screens. That duplication is data-driven here instead of hand-repeated
 * JSX, but the rendered output — 24 spans, same order, same
 * `aria-hidden` pattern — is unchanged.
 */
const LOOP_REPEAT_COUNT = 4;

export function TechnologyMarquee() {
  const { t } = useLanguage();

  return (
    <section aria-label="Technologies" className="bg-accent py-4">
      <div className="overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-9 motion-reduce:animate-none">
          {Array.from({ length: LOOP_REPEAT_COUNT }).map((_, repeatIndex) =>
            MARQUEE_ITEMS.map((key) => (
              <span
                key={`${repeatIndex}-${key}`}
                aria-hidden={repeatIndex > 0 ? true : undefined}
                className="whitespace-nowrap text-sm font-semibold text-white"
              >
                {t.marquee[key]}
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
