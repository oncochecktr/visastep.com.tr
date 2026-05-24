"use client";

type InfoTooltipProps = {
  /** Accessible name for the trigger (e.g. field label). */
  label: string;
  content: string;
};

export function InfoTooltip({ label, content }: InfoTooltipProps) {
  const id = `tip-${label.replace(/\s+/g, "-").slice(0, 24)}`;

  return (
    <span className="group/tip relative inline-flex align-middle">
      <button
        type="button"
        aria-describedby={id}
        className="touch-manipulation ml-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-slate-300/90 bg-slate-50 text-[0.65rem] font-bold leading-none text-slate-500 transition hover:border-sky-400/60 hover:bg-sky-50 hover:text-sky-700 focus:outline-none focus:ring-2 focus:ring-navy-900/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-sky-500/50 dark:hover:bg-sky-950/40 dark:hover:text-sky-300 dark:focus:ring-sky-500/30"
        aria-label={label}
      >
        i
      </button>
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-[min(16rem,calc(100vw-2rem))] -translate-x-1/2 rounded-lg border border-slate-200/90 bg-white px-3 py-2 text-left text-xs font-normal leading-relaxed text-slate-600 opacity-0 shadow-lg shadow-slate-900/10 transition-opacity group-focus-within/tip:pointer-events-auto group-focus-within/tip:opacity-100 group-hover/tip:opacity-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300"
      >
        {content}
      </span>
    </span>
  );
}
