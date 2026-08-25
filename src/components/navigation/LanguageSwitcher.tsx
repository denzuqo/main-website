"use client";

import { useLanguage } from "@/lib/language-context";

/**
 * EN / ID language toggle. Client Component: mutates shared language
 * state and reflects the active language via `aria-pressed` / styling,
 * exactly like the source's `.lang-btn` / `.lang-btn.active` behavior.
 */
export function LanguageSwitcher() {
  const { lang, setLanguage, t } = useLanguage();

  return (
    <div
      className="flex items-center rounded-none border border-line text-[10px] font-bold uppercase tracking-[0.12em]"
      role="group"
      aria-label={t.a11y.langSwitcher}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        className={`lang-btn px-3 py-2.5 transition${lang === "en" ? " active" : ""}`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("id")}
        className={`lang-btn border-l border-line px-3 py-2.5 transition${
          lang === "id" ? " active" : ""
        }`}
        aria-pressed={lang === "id"}
      >
        ID
      </button>
    </div>
  );
}
