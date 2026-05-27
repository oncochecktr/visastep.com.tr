"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { ThemeToggle } from "@/app/components/site/ThemeToggle";
import { homeCopy, type Locale } from "@/lib/locales/home";
import {
  persistLargeText,
  persistTheme,
  readLargeText,
  readLocale,
  readTheme,
  subscribeLargeText,
  subscribeLocale,
  subscribeTheme,
  type ThemeMode,
} from "@/lib/visastep-prefs";

export function SiteFooterControls() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const themeMode = useSyncExternalStore(subscribeTheme, () => readTheme(), () => "system" as ThemeMode);
  const largeText = useSyncExternalStore(subscribeLargeText, readLargeText, () => false);

  const persistThemeCb = useCallback((next: ThemeMode) => {
    persistTheme(next);
  }, []);

  const toggleLargeText = useCallback(() => {
    persistLargeText(!largeText);
  }, [largeText]);

  const a11y = useMemo(() => homeCopy[locale].a11y, [locale]);

  return (
    <div className="mt-8 grid min-h-[7.5rem] gap-6 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2 sm:items-end sm:gap-8">
      <div className="flex min-w-0 flex-col gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{a11y.themeLabel}</span>
        <ThemeToggle
          mode={themeMode}
          persist={persistThemeCb}
          labels={{
            group: a11y.themeLabel,
            light: a11y.themeLight,
            dark: a11y.themeDark,
            system: a11y.themeSystem,
          }}
        />
      </div>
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
        <p className="max-w-sm text-xs leading-relaxed text-slate-500 sm:text-right dark:text-slate-500">
          {a11y.largeTextHint}
        </p>
      </div>
    </div>
  );
}
