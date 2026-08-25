"use client";

import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { EXPERTISE_ITEMS } from "@/data/expertise";
import { ExpertiseIcon } from "@/components/ui/icons";

/** Expertise section: intro copy + divided list of skill cards. */
export function ExpertiseSection() {
  const { t } = useLanguage();

  return (
    <section>
      <div className="mx-auto max-w-[1180px] border-x border-line px-6 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="grid gap-5 lg:grid-cols-[0.6fr_1.4fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[10px] leading-none text-accent">
                &#x2318;
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                {t.expertise.eyebrow}
              </p>
            </div>

            {/* dangerouslySetInnerHTML: static trusted `<br>`-containing heading — see HeroSection for rationale. */}
            <h2
              className="display mt-5 text-4xl font-bold leading-tight sm:text-5xl"
              dangerouslySetInnerHTML={{ __html: t.expertise.title }}
            />
          </Reveal>

          <div className="divide-y divide-line">
            {EXPERTISE_ITEMS.map((item) => {
              const card = t.expertise[item.itemKey];
              return (
                <Reveal
                  key={item.itemKey}
                  className="flex flex-col gap-4 py-7 sm:flex-row sm:items-start sm:gap-8"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center text-accent">
                    <ExpertiseIcon icon={item.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{card.title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
                      {card.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
