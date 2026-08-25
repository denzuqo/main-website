"use client";

/**
 * Client-side language context.
 *
 * ARCHITECTURAL NOTE (documented per migration report):
 * The source HTML swaps nearly all visible text on the page when the
 * language toggle is clicked (via `data-i18n` attributes read at runtime).
 * Preserving that exact behavior means the text-bearing section components
 * need to react to language state — which is only possible in Client
 * Components. Per the migration brief's priority rule ("if architecture
 * and preserving original behavior conflict, preserve original behavior"),
 * this context is the single source of truth for language state, and
 * section components that render translated copy consume it via
 * `useLanguage()`. Truly static primitives (icons, structural wrappers)
 * remain plain server-renderable JSX passed down as children/props where
 * possible.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { translations, type TranslationDict } from "@/data/translations";
import { LANGUAGE_STORAGE_KEY } from "@/config/site";
import type { Language } from "@/types";

interface LanguageContextValue {
  lang: Language;
  t: TranslationDict;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLanguage(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === "en" || stored === "id") return stored;
  } catch {
    // localStorage unavailable — fall back to English, matching source behavior.
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Start with "en" on both server and first client render to avoid a
  // hydration mismatch, then sync from localStorage on mount — matching
  // the source's own DOMContentLoaded-time initialization.
  const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    setLang(readStoredLanguage());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;

    const titleValue = translations[lang].meta.title;
    if (titleValue) document.title = titleValue;

    const descValue = translations[lang].meta.description;
    const metaDescriptionEl = document.querySelector('meta[name="description"]');
    if (metaDescriptionEl && descValue) {
      metaDescriptionEl.setAttribute("content", descValue);
    }
  }, [lang]);

  const setLanguage = useCallback((language: Language) => {
    setLang(language);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // localStorage unavailable — language just won't persist.
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: translations[lang], setLanguage }),
    [lang, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
