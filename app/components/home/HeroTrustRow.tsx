import { IconCheck } from "./HomeIcons";

type HeroTrustRowProps = {
  badges: string[];
  badgesLabel: string;
  freshNote: {
    label: string;
    body: string;
  };
};

export function HeroTrustRow({ badges, badgesLabel, freshNote }: HeroTrustRowProps) {
  return (
    <div className="mt-10 border-t border-slate-200/80 pt-8 dark:border-slate-700/80">
      <ul className="flex flex-wrap gap-2.5" aria-label={badgesLabel}>
        {badges.map((badge) => (
          <li key={badge}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-white px-3.5 py-2 text-sm font-medium leading-snug text-slate-700 shadow-sm shadow-slate-900/[0.03] dark:border-emerald-900/45 dark:bg-slate-900/70 dark:text-slate-300">
              <IconCheck className="text-emerald-600 dark:text-emerald-400" />
              {badge}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-lg border border-sky-100/80 bg-sky-50/60 px-4 py-3 dark:border-sky-900/40 dark:bg-sky-950/20">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky-800 dark:text-sky-300">
          <span
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500 motion-safe:animate-pulse"
            aria-hidden
          />
          {freshNote.label}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{freshNote.body}</p>
      </div>
    </div>
  );
}
