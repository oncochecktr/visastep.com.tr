import Link from "next/link";
import type { HomeCopy } from "@/lib/locales/home";
import { homeBtnPrimaryClass, homeSectionClass, homeSectionInnerClass } from "./home-styles";

type PreEvaluationCopy = HomeCopy["preEvaluation"];

export function PreEvaluationCta({ copy }: { copy: PreEvaluationCopy }) {
  const href = "href" in copy && copy.href ? copy.href : "/degerlendirme";

  return (
    <section
      id="on-degerlendirme"
      className={`${homeSectionClass} border-y-2 border-sky-200/80 bg-gradient-to-r from-sky-50 via-white to-slate-50 py-10 dark:border-sky-900/40 dark:from-sky-950/25 dark:via-slate-950 dark:to-slate-950/40 sm:py-12`}
    >
      <div className={homeSectionInnerClass}>
        <div className="rounded-2xl border border-sky-200/80 bg-white/90 p-6 shadow-lg shadow-sky-900/[0.05] dark:border-sky-900/40 dark:bg-slate-900/60 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-400">
              {copy.badge}
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-navy-900 sm:text-2xl dark:text-slate-50">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.body}</p>
            {"bullets" in copy && copy.bullets?.length ? (
              <ul className="mt-3 list-none space-y-1">
                {copy.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-sky-600 dark:text-sky-400" aria-hidden>
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <Link
            href={href}
            className={`${homeBtnPrimaryClass} mt-6 w-full shrink-0 text-base sm:mt-0 sm:w-auto sm:min-w-[16rem] sm:px-8`}
          >
            {copy.cta} →
          </Link>
        </div>
      </div>
    </section>
  );
}
