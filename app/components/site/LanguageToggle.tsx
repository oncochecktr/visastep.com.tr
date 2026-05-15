"use client";

import { locales, type Locale } from "@/lib/locales/home";

export function LanguageToggle({
  locale,
  persist,
  buttonClassName,
}: {
  locale: Locale;
  persist: (next: Locale) => void;
  buttonClassName: string;
}) {
  return (
    <div
      className="flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium shadow-sm dark:border-slate-600 dark:bg-slate-800/80"
      role="group"
      aria-label="Language"
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => persist(code)}
          aria-pressed={locale === code}
          className={`relative z-10 cursor-pointer touch-manipulation rounded uppercase transition ${buttonClassName} ${
            locale === code
              ? "bg-white text-navy-900 shadow-sm dark:bg-slate-700 dark:text-slate-100"
              : "text-slate-600 hover:bg-white/80 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
