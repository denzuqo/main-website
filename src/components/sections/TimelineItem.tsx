"use client";

import { useLanguage } from "@/lib/language-context";
import type { JourneyItem } from "@/types";

interface TimelineItemProps {
  item: JourneyItem;
  isLast: boolean;
}

/** Single journey timeline entry (year, era label, title, description). */
export function TimelineItem({ item, isLast }: TimelineItemProps) {
  const { t } = useLanguage();
  const entry = t.journey[item.itemKey];

  return (
    <article className={`relative pl-12 ${isLast ? "" : "pb-12"}`}>
      <span className="timeline-dot"></span>

      <div className="flex flex-wrap items-center gap-3">
        <span className="display text-sm font-bold text-accent">{item.year}</span>
        <span className="h-px w-8 bg-line"></span>
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
          {entry.era}
        </span>
      </div>

      <h3 className="display mt-3 text-2xl font-bold">{entry.title}</h3>

      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 text-justify">
        {entry.desc}
      </p>
    </article>
  );
}
