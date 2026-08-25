"use client";

import { useMemo } from "react";
import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { WEB3_TIMELINE } from "@/data/web3";
import { Web3YearGroup } from "@/components/sections/Web3YearGroup";

interface CardLayout {
  isLeftColumn: boolean;
  omitBottomBorder: boolean;
}

/**
 * Computes, per year group, which card sits in the left grid column
 * (gets `sm:border-r`) and whether it needs a bottom border — mirroring
 * the exact border pattern hand-authored in the source markup:
 * every card gets `border-b` except the single, very last card in the
 * whole timeline (the section's own `border-b` already closes it off).
 * Full-width cards always start a fresh row (CSS grid auto-placement),
 * so the left/right column pointer resets after each one.
 */
function computeWeb3Layout(): CardLayout[][] {
  const lastGroup = WEB3_TIMELINE[WEB3_TIMELINE.length - 1];
  const lastProject = lastGroup?.projects[lastGroup.projects.length - 1];

  let columnPointer = 0;

  return WEB3_TIMELINE.map((group) =>
    group.projects.map((project) => {
      const isLeftColumn = project.fullWidth ? true : columnPointer === 0;
      columnPointer = project.fullWidth ? 0 : columnPointer === 0 ? 1 : 0;

      return {
        isLeftColumn,
        omitBottomBorder: project.id === lastProject?.id && group.year === lastGroup?.year,
      };
    })
  );
}

/** Web3 participation section: intro copy + year-by-year project timeline. */
export function Web3Section() {
  const { t } = useLanguage();
  const layoutByGroup = useMemo(computeWeb3Layout, []);

  return (
    <section id="web3" className="scroll-mt-28 border-t border-b border-line">
      <div className="mx-auto max-w-[1180px] border-x border-line">
        <Reveal className="p-6 pt-6 pb-9 sm:p-6 sm:pt-8 lg:p-8 lg:pt-10">
          <div className="flex items-center gap-1.5">
            <span aria-hidden="true" className="text-[10px] leading-none text-accent">
              &#x2318;
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
              {t.web3.eyebrow}
            </p>
          </div>

          {/* dangerouslySetInnerHTML: static trusted `<br>`-containing heading — see HeroSection for rationale. */}
          <h2
            className="display mt-3.5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl"
            dangerouslySetInnerHTML={{ __html: t.web3.title }}
          />

          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 text-justify">
            {t.web3.desc}
          </p>
        </Reveal>

        {WEB3_TIMELINE.map((group, index) => (
          <Web3YearGroup
            key={group.year}
            group={group}
            isFirst={index === 0}
            layout={layoutByGroup[index] ?? []}
          />
        ))}
      </div>
    </section>
  );
}
