/** Yol haritası — tek renk, yumuşak çizgi ikonlar (renkli emoji yok) */

import type { ReactNode } from "react";
import type { RoadmapIconId } from "@/lib/visa-data/family-reunification/roadmaps/types";

export type { RoadmapIconId };

const ICON_CLASS = "h-[18px] w-[18px] shrink-0 text-slate-400 dark:text-slate-500";

type Props = { name: RoadmapIconId; className?: string };

function Svg({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? ICON_CLASS}
      aria-hidden
    >
      {children}
    </svg>
  );
}

const ICONS: Record<RoadmapIconId, ReactNode> = {
  check: (
    <Svg>
      <path d="M9 12l2 2 4-4" />
      <circle cx="12" cy="12" r="9" />
    </Svg>
  ),
  document: (
    <Svg>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </Svg>
  ),
  post: (
    <Svg>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <path d="M22 6l-10 7L2 6" />
    </Svg>
  ),
  wait: (
    <Svg>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Svg>
  ),
  forward: (
    <Svg>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  ),
  web: (
    <Svg>
      <circle cx="12" cy="12" r="9" />
      <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
    </Svg>
  ),
  list: (
    <Svg>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M5 6h.01M5 12h.01M5 18h.01" />
    </Svg>
  ),
  consulate: (
    <Svg>
      <path d="M3 21h18M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-6h6v6" />
    </Svg>
  ),
  travel: (
    <Svg>
      <path d="M2 12h20M14 6l6 6-6 6" />
    </Svg>
  ),
  validate: (
    <Svg>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 118 0v3" />
    </Svg>
  ),
  study: (
    <Svg>
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </Svg>
  ),
  folder: (
    <Svg>
      <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
    </Svg>
  ),
  calendar: (
    <Svg>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </Svg>
  ),
  reference: (
    <Svg>
      <path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18" />
    </Svg>
  ),
};

export function RoadmapIcon({ name, className }: Props) {
  return <span className="inline-flex">{ICONS[name] ?? ICONS.document}</span>;
}

export function RoadmapCountryBadge({ code }: { code: string }) {
  return (
    <span
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100/90 text-[11px] font-semibold tracking-wide text-slate-500 dark:bg-slate-800/90 dark:text-slate-400"
      aria-hidden
    >
      {code.toUpperCase()}
    </span>
  );
}
