"use client";

import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";

/** Personal-principle statement, on the accent-blue full-bleed band. */
export function PrincipleSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-accent">
      <div className="mx-auto max-w-[1180px] p-6 sm:p-6 lg:p-8">
        <div className="relative overflow-hidden rounded-none text-white">
          <div className="absolute inset-0 grid-pattern opacity-[0.12]"></div>

          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-center">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
                {t.principle.eyebrow}
              </p>

              {/* dangerouslySetInnerHTML: static trusted `<br>`-containing heading — see HeroSection for rationale. */}
              <h2
                className="display mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl"
                dangerouslySetInnerHTML={{ __html: t.principle.title }}
              />
            </Reveal>

            <Reveal className="lg:pl-10">
              <p className="text-sm leading-7 text-white/70 text-justify">{t.principle.desc}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
