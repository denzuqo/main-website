/**
 * Inline SVG icons, migrated 1:1 (exact `d` paths) from the source markup.
 * Pure presentational Server Components — no interactivity.
 */

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M5 12h14"></path>
      <path d="m13 6 6 6-6 6"></path>
    </svg>
  );
}

export function ChevronUpIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="m18 15-6-6-6 6"></path>
    </svg>
  );
}

export function BranchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="m8 9-4 3 4 3"></path>
      <path d="m16 9 4 3-4 3"></path>
      <path d="m14 5-4 14"></path>
    </svg>
  );
}

export function ServerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2"></rect>
      <path d="M7 8h10"></path>
      <path d="M7 12h5"></path>
      <path d="M7 16h8"></path>
    </svg>
  );
}

export function LayersIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M12 3v18"></path>
      <path d="M5 8.5 12 12l7-3.5"></path>
      <path d="M5 15.5 12 12l7 3.5"></path>
    </svg>
  );
}

export function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8"></circle>
      <path d="M12 8v4l2.5 2.5"></path>
    </svg>
  );
}

const EXPERTISE_ICONS = {
  branch: BranchIcon,
  server: ServerIcon,
  layers: LayersIcon,
  clock: ClockIcon,
} as const;

export function ExpertiseIcon({
  icon,
  className,
}: {
  icon: keyof typeof EXPERTISE_ICONS;
  className?: string;
}) {
  const IconComponent = EXPERTISE_ICONS[icon];
  return <IconComponent className={className} />;
}
