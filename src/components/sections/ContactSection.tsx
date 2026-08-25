"use client";

import { useLanguage } from "@/lib/language-context";
import { Reveal } from "@/components/ui/Reveal";
import { SOCIAL_LINKS, CONTACT_EMAIL } from "@/config/site";

/** Contact section: heading/CTA copy + profile links, plus an "interests" aside card. */
export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-28 border-t border-line">
      <div className="mx-auto max-w-[1180px] border-x border-line px-6 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-24">
          <Reveal>
            <div className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[10px] leading-none text-accent">
                &#x2318;
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                {t.contact.eyebrow}
              </p>
            </div>

            {/*
              dangerouslySetInnerHTML: the source title includes an inline
              `<span class="gradient-text">` for partial styling, not just
              a `<br>`. Static trusted content — see HeroSection for the
              general rationale.
            */}
            <h2
              className="display mt-5 max-w-3xl text-5xl font-bold leading-[1.02] sm:text-7xl"
              dangerouslySetInnerHTML={{ __html: t.contact.title }}
            />

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 text-justify">
              {t.contact.desc}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SOCIAL_LINKS.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-none border border-line px-4 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
              >
                {SOCIAL_LINKS.github.label}
              </a>
              <a
                href={SOCIAL_LINKS.twitter.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-none border border-line px-4 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
              >
                {SOCIAL_LINKS.twitter.label}
              </a>
              <a
                href={SOCIAL_LINKS.email.href}
                className="rounded-none border border-line px-4 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
              >
                {SOCIAL_LINKS.email.label}
              </a>
            </div>
          </Reveal>

          <Reveal as="aside">
            <div className="rounded-none border border-line bg-soft p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                {t.contact.aside.label}
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-sm font-semibold">{t.contact.aside.item1}</span>
                  <span className="text-accent">↗</span>
                </div>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-sm font-semibold">{t.contact.aside.item2}</span>
                  <span className="text-accent">↗</span>
                </div>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-sm font-semibold">{t.contact.aside.item3}</span>
                  <span className="text-accent">↗</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{t.contact.aside.item4}</span>
                  <span className="text-accent">↗</span>
                </div>
              </div>

              <div className="mt-7 rounded-none bg-white p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-slate-400">
                  {t.contact.aside.emailLabel}
                </p>
                <a
                  href={SOCIAL_LINKS.email.href}
                  className="mt-2 inline-block text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
