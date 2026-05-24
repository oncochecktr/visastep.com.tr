"use client";

import type { ReactNode } from "react";
import type { FeeCountryItem } from "@/lib/fees/countries";

type FeesCountrySidebarProps = {
  us: FeeCountryItem;
  schengen: FeeCountryItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  labels: {
    title: string;
    regionUs: string;
    regionSchengen: string;
  };
};

function CountryButton({
  country,
  selected,
  onSelect,
}: {
  country: FeeCountryItem;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(country.id)}
      aria-current={selected ? "true" : undefined}
      className={`flex w-full flex-col rounded-lg px-3 py-2.5 text-left text-sm transition ${
        selected
          ? "bg-navy-900 text-white shadow-sm dark:bg-sky-600"
          : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80"
      }`}
    >
      <span className="font-medium">{country.label}</span>
      <span className={`mt-0.5 text-xs ${selected ? "text-white/75 dark:text-sky-100/80" : "text-slate-500 dark:text-slate-500"}`}>
        {country.center}
      </span>
    </button>
  );
}

function RegionHeading({ children }: { children: ReactNode }) {
  return (
    <p className="px-3 pb-1 pt-3 text-[0.65rem] font-semibold uppercase tracking-wider text-slate-500 first:pt-0 dark:text-slate-400">
      {children}
    </p>
  );
}

export function FeesCountrySidebar({
  us,
  schengen,
  selectedId,
  onSelect,
  labels,
}: FeesCountrySidebarProps) {
  return (
    <aside className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
      <h2 className="text-sm font-semibold text-navy-900 dark:text-slate-100">{labels.title}</h2>
      <nav className="mt-3 flex flex-col gap-0.5" aria-label={labels.title}>
        <RegionHeading>{labels.regionUs}</RegionHeading>
        <CountryButton country={us} selected={selectedId === us.id} onSelect={onSelect} />

        <RegionHeading>{labels.regionSchengen}</RegionHeading>
        {schengen.map((country) => (
          <CountryButton key={country.id} selected={selectedId === country.id} onSelect={onSelect} country={country} />
        ))}
      </nav>
    </aside>
  );
}
