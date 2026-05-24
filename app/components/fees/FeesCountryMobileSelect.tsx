"use client";

import type { FeeCountryItem } from "@/lib/fees/countries";

type FeesCountryMobileSelectProps = {
  us: FeeCountryItem;
  schengen: FeeCountryItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  label: string;
  regionUs: string;
  regionSchengen: string;
};

export function FeesCountryMobileSelect({
  us,
  schengen,
  selectedId,
  onSelect,
  label,
  regionUs,
  regionSchengen,
}: FeesCountryMobileSelectProps) {
  return (
    <div className="sticky top-[4.25rem] z-30 -mx-1 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-3 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-950/95 lg:hidden">
      <label htmlFor="fees-country-mobile-select" className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </label>
      <select
        id="fees-country-mobile-select"
        value={selectedId}
        onChange={(e) => onSelect(e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-navy-900 shadow-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
      >
        <optgroup label={regionUs}>
          <option value={us.id}>
            {us.label} — {us.center}
          </option>
        </optgroup>
        <optgroup label={regionSchengen}>
          {schengen.map((country) => (
            <option key={country.id} value={country.id}>
              {country.label} — {country.center}
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  );
}
