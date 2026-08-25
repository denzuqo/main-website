"use client";

import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/icons";

/** Hero section: headline, lead paragraph, primary CTA, and stat/focus list. */
export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-60 [-webkit-mask-image:radial-gradient(circle_at_78%_45%,black_0%,rgba(0,0,0,.5)_35%,transparent_75%)] [mask-image:radial-gradient(circle_at_78%_45%,black_0%,rgba(0,0,0,.5)_35%,transparent_75%)]"
      ></div>
      <div aria-hidden="true" className="hero-glow right-[-120px] top-1/2 -translate-y-1/2"></div>

      <div className="relative mx-auto flex min-h-[50vh] max-w-[1180px] border-x border-line flex-col justify-center px-6 py-5 sm:px-6 sm:py-7 lg:min-h-[58vh] lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <Reveal>
            {/*
              dangerouslySetInnerHTML: the source used `data-i18n-html` here
              because the heading contains a literal `<br>` line break.
              Content comes only from the static, developer-authored
              translations module (never user input), so this is safe
              without a sanitizer — pulling in a sanitization dependency
              for compile-time-trusted string constants would be
              over-engineering for this page.
            */}
            <h1
              className="display max-w-2xl text-4xl font-800 leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
              dangerouslySetInnerHTML={{ __html: t.hero.title }}
            />

            <p className="max-w-xl mt-6 text-sm leading-7 text-slate-600 sm:text-base text-justify">
              {t.hero.desc}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#experience"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-[11px] font-bold uppercase tracking-[.06em] text-white transition hover:bg-[#2323f5]"
              >
                <span>{t.hero.cta.primary}</span>
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="display mt-3 text-4xl font-bold sm:text-5xl">20+</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              {t.hero.stats["1"]}
            </p>

            <div className="mt-8 text-sm font-semibold uppercase tracking-[0.08em] text-ink">
              <p className="border-line py-2.5">{t.hero.focus["1"]}</p>
              <p className="border-t border-line py-2.5">{t.hero.focus["2"]}</p>
              <p className="border-t border-line py-2.5">{t.hero.focus["3"]}</p>
              <p className="border-t border-line py-2.5">{t.hero.focus["4"]}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
