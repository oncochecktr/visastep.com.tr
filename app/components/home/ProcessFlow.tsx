import Link from "next/link";
import type { HomeCopy } from "@/lib/locales/home";
import { homeHeadingClass, homeSectionClass, homeSectionInnerClass, homeSubheadingClass } from "./home-styles";

type ProcessFlowCopy = HomeCopy["processFlow"];

type Step = ProcessFlowCopy["steps"][number];

function ProcessStepCard({ step, index }: { step: Step; index: number }) {
  return (
    <div className="flex w-full min-w-0 flex-col rounded-xl border border-sky-200/70 bg-white p-3 shadow-sm shadow-slate-900/[0.03] transition duration-300 hover:-translate-y-1 hover:border-sky-300/90 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-900/60 dark:hover:border-sky-700 sm:p-4 md:flex-1">
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.65rem] font-bold text-white dark:bg-sky-600"
        aria-hidden
      >
        {index + 1}
      </span>
      <h3 className="mt-2 text-sm font-semibold leading-snug text-navy-900 dark:text-slate-100">{step.title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step.desc}</p>
    </div>
  );
}

function FlowArrow({ vertical, className }: { vertical?: boolean; className?: string }) {
  return (
    <span className={className} aria-hidden>
      {vertical ? "↓" : "→"}
    </span>
  );
}

export function ProcessFlow({ copy }: { copy: ProcessFlowCopy }) {
  const cta = "cta" in copy ? copy.cta : null;

  return (
    <section
      id="surec"
      className={`${homeSectionClass} bg-[linear-gradient(180deg,#ffffff_0%,#f5f9ff_100%)] py-12 dark:bg-[linear-gradient(180deg,#020617_0%,#07111f_58%,#020617_100%)] sm:py-14`}
    >
      <div className={homeSectionInnerClass}>
        <h2 className={homeHeadingClass}>{copy.title}</h2>
        <p className={homeSubheadingClass}>{copy.subtitle}</p>

        {/* Mobil: dikey tam genişlik kartlar */}
        <ol className="mt-6 flex list-none flex-col md:hidden" role="list">
          {copy.steps.map((step, index) => (
            <li key={step.title}>
              <ProcessStepCard step={step} index={index} />
              {index < copy.steps.length - 1 ? (
                <div className="flex justify-center py-1.5 text-base text-slate-300 dark:text-slate-600" aria-hidden>
                  <FlowArrow vertical />
                </div>
              ) : null}
            </li>
          ))}
        </ol>

        {/* Masaüstü: 5 kart + ok — kart yüksekliği içeriğe göre */}
        <ol className="mt-6 hidden list-none items-start gap-2 md:flex" role="list">
          {copy.steps.map((step, index) => (
            <li key={step.title} className="contents">
              <ProcessStepCard step={step} index={index} />
              {index < copy.steps.length - 1 ? (
                <div className="flex w-5 shrink-0 items-center self-center text-slate-300 dark:text-slate-600">
                  <FlowArrow />
                </div>
              ) : null}
            </li>
          ))}
        </ol>

        {cta ? (
          <div className="mt-8 flex flex-col items-center gap-1.5 text-center">
            <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">{cta.text}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{cta.sub}</p>
            <Link
              href={cta.href}
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              {cta.btn} →
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
