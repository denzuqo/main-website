"use client";

import { useLanguage } from "@/lib/language-context";
import type { Web3Project } from "@/types";

interface Web3ProjectCardProps {
  project: Web3Project;
  /** Whether this card sits in the left grid column on sm+ (gets the border-r). */
  isLeftColumn: boolean;
  /** True only for the single, very last card in the whole Web3 timeline. */
  omitBottomBorder: boolean;
}

/** A single Web3 ecosystem card (name, description, tag chips). */
export function Web3ProjectCard({
  project,
  isLeftColumn,
  omitBottomBorder,
}: Web3ProjectCardProps) {
  const { t } = useLanguage();
  const desc = t.web3.projects[project.id].desc;

  const borderClasses = [
    omitBottomBorder ? "" : "border-b border-line",
    !project.fullWidth && isLeftColumn ? "sm:border-r" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={`web3-card flex flex-col p-6 sm:p-7 ${
        project.fullWidth ? "col-span-1 sm:col-span-2" : ""
      } ${borderClasses}`.trim()}
    >
      <h3 className="text-base font-bold">{project.name}</h3>
      <p className="mt-2.5 max-w-2xl text-xs leading-6 text-slate-500">{desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="web3-tag">
            {t.web3.tags[tag]}
          </span>
        ))}
      </div>
    </div>
  );
}
