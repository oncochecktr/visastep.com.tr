import type { HomeCopy } from "@/lib/locales/home";
import { IconCheck } from "./HomeIcons";

type TrustStripCopy = HomeCopy["trustStrip"];

export function HeroTrustStrip({ copy }: { copy: TrustStripCopy }) {
  return (
    <section
      className="border-b border-slate-100 bg-white/80 py-4 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/80 sm:py-5"
      aria-label={copy.ariaLabel}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ul className="flex list-none flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-3">
          {copy.items.map((item) => (
            <li
              key={item.label}
              className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg border border-slate-200/80 bg-slate-50/60 px-3.5 py-2 sm:min-w-[9.5rem] dark:border-slate-700/60 dark:bg-slate-900/40"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-navy-900/90 text-white dark:bg-sky-600"
                aria-hidden
              >
                <IconCheck className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-navy-900 dark:text-slate-100">{item.label}</span>
                <span className="block text-xs leading-snug text-slate-500 dark:text-slate-400">{item.desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
