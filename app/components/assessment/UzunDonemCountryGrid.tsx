import Link from "next/link";
import {
  UZUN_DONEM_COUNTRIES,
  uzunDonemCountryPath,
  type UzunDonemCountry,
} from "@/lib/assessment/navigation";

function CountryTile({ country }: { country: UzunDonemCountry }) {
  const active = country.familyTestAvailable || country.workTestAvailable;

  return (
    <Link
      href={uzunDonemCountryPath(country.slug)}
      className={`flex flex-col rounded-2xl border px-4 py-4 transition ${
        active
          ? "border-sky-200/90 bg-white hover:border-sky-400 dark:border-sky-900/50 dark:bg-slate-950/10 dark:hover:border-sky-700"
          : "border-slate-200/90 bg-white hover:border-slate-300 dark:border-slate-800/90 dark:bg-slate-950/10"
      }`}
    >
      <span className="text-lg font-semibold text-navy-900 dark:text-slate-50">
        {country.name}
      </span>
      <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {active ? "Test seçenekleri" : "Veri eklenecek"}
      </span>
      {country.familyTestAvailable ? (
        <span className="mt-2 inline-block w-fit rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
          Aile birleşimi
        </span>
      ) : null}
    </Link>
  );
}

export function UzunDonemCountryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {UZUN_DONEM_COUNTRIES.map((country) => (
        <CountryTile key={country.slug} country={country} />
      ))}
    </div>
  );
}
