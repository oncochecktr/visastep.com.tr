/** Shared form navigation button styling. */
export const formButtonBaseClassName =
  "font-sans touch-manipulation min-h-[48px] rounded-[10px] px-5 py-2.5 text-sm font-semibold transition-[background-color,border-color,box-shadow] duration-150";

export const formButtonPrimaryClassName =
  `${formButtonBaseClassName} bg-navy-900 text-white shadow-sm shadow-navy-900/15 hover:bg-navy-800 hover:shadow-md hover:shadow-navy-900/22 dark:bg-sky-600 dark:shadow-sky-500/20 dark:hover:bg-sky-500 dark:hover:shadow-sky-500/30`;

export const formButtonSecondaryClassName =
  `${formButtonBaseClassName} border border-slate-200 bg-white text-navy-900 shadow-sm shadow-slate-900/[0.03] hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-slate-900/[0.06] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:shadow-none dark:hover:border-slate-500 dark:hover:bg-slate-800/80`;

export const formButtonSuccessClassName =
  `${formButtonBaseClassName} bg-[#25D366] text-white shadow-sm shadow-[#25D366]/20 hover:bg-[#20bd5a] hover:shadow-md hover:shadow-[#25D366]/28`;
