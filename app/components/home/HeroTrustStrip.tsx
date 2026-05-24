import type { HomeCopy } from "@/lib/locales/home";
import { IconCheck } from "./HomeIcons";

type TrustStripCopy = HomeCopy["trustStrip"];

export function HeroTrustStrip({ copy }: { copy: TrustStripCopy }) {
  const stat = "experienceStat" in copy ? copy.experienceStat : null;

  return (
    <section
      className="border-b border-slate-100 bg-white/80 py-5 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/80 sm:py-6"
      aria-label={copy.ariaLabel}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {stat ? (
          <div className="mb-4 rounded-2xl border border-sky-200/80 bg-gradient-to-r from-sky-50/90 via-white to-sky-50/60 px-5 py-4 shadow-sm shadow-sky-900/[0.04] dark:border-sky-900/40 dark:from-sky-950/30 dark:via-slate-950 dark:to-sky-950/20 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="text-3xl font-semibold tracking-tight text-navy-900 tabular-nums dark:text-slate-50 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{stat.label}</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:mt-0 sm:max-w-xs sm:text-right dark:text-slate-400">
              {stat.footnote}
            </p>
          </div>
        ) : null}

        <ul className="flex list-none flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-4">
          {copy.items.map((item) => (
            <li
              key={item.label}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-2.5 sm:min-w-[10rem] dark:border-slate-700/60 dark:bg-slate-900/40"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-900/90 text-white dark:bg-sky-600"
                aria-hidden
              >
                <IconCheck className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-navy-900 dark:text-slate-100">{item.label}</span>
                <span className="block text-xs leading-snug text-slate-500 dark:text-slate-400">{item.desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
