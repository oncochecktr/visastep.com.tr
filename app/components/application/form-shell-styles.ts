/** Shared application form shell — card, step nav (Schengen + US). */
export const FORM_CARD_CLASS =
  "application-guided-form rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.04] dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-none";

export const FORM_CARD_SCHENGEN_CLASS = `${FORM_CARD_CLASS} schengen-guided-form`;

const FORM_STEP_NAV_BASE =
  "touch-manipulation flex min-h-[3.25rem] w-full min-w-0 flex-col items-center justify-center px-2 py-2.5 text-center transition sm:min-h-[3.75rem] sm:px-3 sm:py-3 lg:min-h-[4rem]";

export function formStepNavButtonClass(active: boolean, done: boolean): string {
  if (active) {
    return `${FORM_STEP_NAV_BASE} rounded-xl border border-navy-900/15 bg-navy-900/[0.06] text-navy-900 ring-2 ring-navy-900/10 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-slate-50 dark:ring-sky-500/20`;
  }
  if (done) {
    return `${FORM_STEP_NAV_BASE} rounded-xl border border-emerald-200/70 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/35 dark:bg-emerald-950/25 dark:text-emerald-100`;
  }
  return `${FORM_STEP_NAV_BASE} rounded-xl border border-transparent bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-400`;
}
