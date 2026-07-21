import Link from "next/link";
import type { HomeCopy } from "@/lib/locales/home";
import { HOME_PREVIEW_FAIRS } from "@/lib/fuar-takvimi/home-preview-fairs";
import { homeBtnPrimaryClass } from "./home-styles";

type Copy = HomeCopy["tradeDiscoveryPreview"];

function PreviewCard({ fair }: { fair: (typeof HOME_PREVIEW_FAIRS)[number] }) {
  return (
    <article className="trade-discovery-card shrink-0 snap-start rounded-lg border border-emerald-200/80 bg-white px-3 py-2.5 shadow-sm shadow-emerald-950/[0.03] transition duration-300 will-change-transform hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md dark:border-emerald-900/35 dark:bg-slate-900/80 dark:hover:border-emerald-800">
      <p className="truncate text-[0.7rem] font-bold uppercase tracking-wide text-navy-900 dark:text-slate-100">
        {fair.title}
      </p>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{fair.city}</p>
      <p className="mt-1 line-clamp-2 text-[0.65rem] leading-snug text-slate-500">{fair.sector}</p>
      <p className="mt-1.5 text-[0.65rem] font-medium text-sky-800 dark:text-sky-400">{fair.dateLabel}</p>
    </article>
  );
}

export function TradeDiscoveryPreview({ copy }: { copy: Copy }) {
  const marqueeFairs = [...HOME_PREVIEW_FAIRS, ...HOME_PREVIEW_FAIRS];

  return (
    <section
      className="trade-discovery-section home-soft-motion border-b border-emerald-200/70 bg-[linear-gradient(180deg,#ffffff_0%,#f4fbf8_100%)] dark:border-slate-800 dark:bg-[linear-gradient(180deg,#020617_0%,#07130f_100%)]"
      aria-labelledby="trade-discovery-title"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:items-center xl:gap-10">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-800 dark:text-sky-400">
              {copy.eyebrow}
            </p>
            <h2
              id="trade-discovery-title"
              className="mt-2 text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50 sm:text-[1.65rem]"
            >
              {copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.subtitle}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.body}</p>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">{copy.trustNote}</p>
            <Link href="/fuar-takvimi" className={`${homeBtnPrimaryClass} mt-6 inline-flex !min-h-[44px]`}>
              {copy.cta}
            </Link>
          </div>

          <div className="min-w-0">
            <ul className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {copy.checklist.map((line) => (
                <li key={line} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="mt-0.5 shrink-0 font-semibold text-emerald-600" aria-hidden>
                    ✓
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div
              className="trade-discovery-strip relative overflow-hidden rounded-xl border border-emerald-200/80 bg-emerald-50/70 py-3 shadow-sm shadow-emerald-950/[0.03] dark:border-emerald-900/35 dark:bg-emerald-950/15"
              aria-hidden
            >
              <div className="trade-discovery-viewport overflow-hidden">
                <div className="trade-discovery-track trade-discovery-track--snap items-stretch gap-3">
                  {HOME_PREVIEW_FAIRS.map((fair) => (
                    <PreviewCard key={fair.id} fair={fair} />
                  ))}
                </div>
                <div className="trade-discovery-track trade-discovery-track--marquee hidden items-stretch gap-3 px-3 xl:flex">
                  {marqueeFairs.map((fair, i) => (
                    <PreviewCard key={`${fair.id}-${i}`} fair={fair} />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-2 text-center text-[0.65rem] text-slate-400 xl:text-left">{copy.scrollHint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
