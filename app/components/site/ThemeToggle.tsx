"use client";

import type { ThemeMode } from "@/lib/visastep-prefs";

export function ThemeToggle({
  mode,
  persist,
  labels,
  modes = ["light", "dark", "system"],
}: {
  mode: ThemeMode;
  persist: (next: ThemeMode) => void;
  labels: { light: string; dark: string; system: string; group: string };
  modes?: ThemeMode[];
}) {
  return (
    <div
      className="flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs font-medium shadow-sm dark:border-slate-600 dark:bg-slate-800/80"
      role="group"
      aria-label={labels.group}
    >
      {modes.map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => persist(m)}
          aria-pressed={mode === m}
          className={`cursor-pointer touch-manipulation rounded px-2 py-2 transition sm:px-2.5 ${
            mode === m
              ? "bg-white text-navy-900 shadow-sm dark:bg-slate-700 dark:text-slate-100"
              : "text-slate-600 hover:bg-white/80 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white"
          }`}
        >
          {m === "light" ? labels.light : m === "dark" ? labels.dark : labels.system}
        </button>
      ))}
    </div>
  );
}
