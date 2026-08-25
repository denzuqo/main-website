"use client";

import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";

/** About section: eyebrow, heading, lead paragraph, two body paragraphs, and skill tags. */
export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-28">
      <div className="mx-auto max-w-[1180px] border-x border-line px-6 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <Reveal>
            <div className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[10px] leading-none text-accent">
                &#x2318;
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                {t.about.eyebrow}
              </p>
            </div>

            {/* dangerouslySetInnerHTML: static trusted `<br>`-containing heading — see HeroSection for rationale. */}
            <h2
              className="display mt-5 text-4xl font-bold leading-tight sm:text-5xl"
              dangerouslySetInnerHTML={{ __html: t.about.title }}
            />
          </Reveal>

          <Reveal>
            <p className="max-w-3xl text-xl leading-8 text-ink sm:text-2xl sm:leading-9">
              {t.about.lead}
            </p>

            <div className="mt-7 grid gap-5 text-sm leading-7 text-slate-600 text-justify sm:grid-cols-2">
              <p>{t.about.para1}</p>
              <p>{t.about.para2}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-none bg-soft px-3 py-2 text-xs font-medium text-slate-600">
                {t.about.tag1}
              </span>
              <span className="rounded-none bg-soft px-3 py-2 text-xs font-medium text-slate-600">
                {t.about.tag2}
              </span>
              <span className="rounded-none bg-soft px-3 py-2 text-xs font-medium text-slate-600">
                {t.about.tag3}
              </span>
              <span className="rounded-none bg-soft px-3 py-2 text-xs font-medium text-slate-600">
                {t.about.tag4}
              </span>
              <span className="rounded-none bg-soft px-3 py-2 text-xs font-medium text-slate-600">
                {t.about.tag5}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
