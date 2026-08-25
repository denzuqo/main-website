"use client";

import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { JOURNEY_ITEMS } from "@/data/journey";
import { TimelineItem } from "@/components/sections/TimelineItem";

/** Journey section: intro copy + vertical timeline of milestones. */
export function JourneySection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="scroll-mt-28">
      <div className="mx-auto max-w-[1180px] border-x border-line px-6 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="grid gap-14 lg:grid-cols-[0.55fr_1.45fr] lg:gap-24">
          <Reveal>
            <div className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[10px] leading-none text-accent">
                &#x2318;
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                {t.journey.eyebrow}
              </p>
            </div>

            {/* dangerouslySetInnerHTML: static trusted `<br>`-containing heading — see HeroSection for rationale. */}
            <h2
              className="display mt-5 text-4xl font-bold leading-tight sm:text-5xl"
              dangerouslySetInnerHTML={{ __html: t.journey.title }}
            />

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-600 text-justify">
              {t.journey.desc}
            </p>
          </Reveal>

          <Reveal className="relative">
            <div className="timeline-line"></div>
            {JOURNEY_ITEMS.map((item, index) => (
              <TimelineItem
                key={item.year}
                item={item}
                isLast={index === JOURNEY_ITEMS.length - 1}
              />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
