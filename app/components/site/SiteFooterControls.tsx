"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { homeCopy, type Locale } from "@/lib/locales/home";
import {
  persistLargeText,
  readLargeText,
  readLocale,
  subscribeLargeText,
  subscribeLocale,
} from "@/lib/visastep-prefs";

export function SiteFooterControls() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const largeText = useSyncExternalStore(subscribeLargeText, readLargeText, () => false);

  const toggleLargeText = useCallback(() => {
    persistLargeText(!largeText);
  }, [largeText]);

  const a11y = useMemo(() => homeCopy[locale].a11y, [locale]);

  return (
    <div className="mt-8 flex min-h-16 flex-col gap-2 border-t border-slate-200 pt-8 dark:border-slate-800 sm:items-end">
      <div className="flex min-w-0 flex-col gap-2 sm:items-end">
        <button
          type="button"
          aria-pressed={largeText}
          title={a11y.largeTextHint}
          onClick={toggleLargeText}
          className={`touch-manipulation w-fit rounded-md border px-3 py-2 text-xs font-semibold transition ${
            largeText
              ? "border-navy-900 bg-navy-900 text-white dark:border-sky-500 dark:bg-sky-600"
              : "border-slate-200 bg-slate-50 text-navy-900 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          }`}
        >
          {a11y.largeText}
        </button>
      </div>
    </div>
  );
}
