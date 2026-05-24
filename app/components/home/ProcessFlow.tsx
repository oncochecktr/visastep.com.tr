import type { HomeCopy } from "@/lib/locales/home";

type ProcessFlowCopy = HomeCopy["processFlow"];

type Step = ProcessFlowCopy["steps"][number];

function ProcessStepCard({ step, index }: { step: Step; index: number }) {
  return (
    <div className="flex h-full w-full min-w-0 flex-col rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-700 dark:bg-slate-900/60 sm:p-5 md:flex-1">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white dark:bg-sky-600"
        aria-hidden
      >
        {index + 1}
      </span>
      <h3 className="mt-3 text-sm font-semibold leading-snug text-navy-900 dark:text-slate-100">{step.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{step.desc}</p>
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
  return (
    <section id="surec" className="scroll-mt-20 border-b border-slate-100 bg-white py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{copy.subtitle}</p>

        {/* Mobil: dikey tam genişlik kartlar */}
        <ol className="mt-8 flex list-none flex-col md:hidden" role="list">
          {copy.steps.map((step, index) => (
            <li key={step.title}>
              <ProcessStepCard step={step} index={index} />
              {index < copy.steps.length - 1 ? (
                <div className="flex justify-center py-2.5 text-lg text-slate-300 dark:text-slate-600" aria-hidden>
                  <FlowArrow vertical />
                </div>
              ) : null}
            </li>
          ))}
        </ol>

        {/* Masaüstü: 5 kart + ok */}
        <ol className="mt-8 hidden list-none items-stretch gap-1 md:flex" role="list">
          {copy.steps.map((step, index) => (
            <li key={step.title} className="contents">
              <ProcessStepCard step={step} index={index} />
              {index < copy.steps.length - 1 ? (
                <div className="flex w-6 shrink-0 items-center justify-center text-slate-300 dark:text-slate-600">
                  <FlowArrow />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
