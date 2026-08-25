"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language-context";

/** Site footer: brand mark, tagline, and copyright line with the current year. */
export function Footer() {
  const { t } = useLanguage();
  // Computed client-side only after mount (matches the source, which set
  // `#year` from `DOMContentLoaded`), avoiding a server/client date mismatch.
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="display text-[11px] font-bold uppercase tracking-[.12em]">denzuqo</p>
          <p className="mt-1 text-[10px] text-ink/60">{t.footer.tagline}</p>
        </div>

        <p className="text-[10px] text-ink/50">
          © <span>{year ?? ""}</span> Denzuqo. <span>{t.footer.builtWith}</span>
        </p>
      </div>
    </footer>
  );
}
