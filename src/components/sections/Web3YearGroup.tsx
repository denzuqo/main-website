"use client";

import { Reveal } from "@/components/ui/Reveal";
import { Web3ProjectCard } from "@/components/sections/Web3ProjectCard";
import type { Web3YearGroup as Web3YearGroupType } from "@/types";

interface Web3YearGroupProps {
  group: Web3YearGroupType;
  /** Only the first year group gets the outer `border-t` (source markup). */
  isFirst: boolean;
  /** Column position (left/right) + omit-bottom-border flags, precomputed for each project by the parent. */
  layout: { isLeftColumn: boolean; omitBottomBorder: boolean }[];
}

/** One year's row: a rotated year label rail + its grid of project cards. */
export function Web3YearGroup({ group, isFirst, layout }: Web3YearGroupProps) {
  return (
    <Reveal
      as="div"
      className={`flex${isFirst ? " border-t border-line" : ""}`}
    >
      <div className="web3-year col-span-1 bg-accent flex items-start justify-center border-b border-white pt-11">
        <p className="display text-2xl font-bold text-white rotate-90 tracking-widest sm:text-3xl">
          {group.year}
        </p>
      </div>

      <div className="flex-1 web3-grid grid grid-cols-1 sm:grid-cols-2 w-full">
        {group.projects.map((project, index) => (
          <Web3ProjectCard
            key={project.id}
            project={project}
            isLeftColumn={layout[index]?.isLeftColumn ?? true}
            omitBottomBorder={layout[index]?.omitBottomBorder ?? false}
          />
        ))}
      </div>
    </Reveal>
  );
}
