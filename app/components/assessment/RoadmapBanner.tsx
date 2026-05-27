import Link from "next/link";
import { RoadmapCountryBadge } from "@/app/components/application/roadmap/RoadmapIcon";

export function RoadmapBanner({
  countryName,
  countryCode,
  href,
}: {
  countryName: string;
  countryCode: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 py-3 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900/35 dark:hover:border-slate-600"
    >
      <RoadmapCountryBadge code={countryCode} />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Adım adım yol haritası
        </p>
        <p className="text-sm font-medium text-navy-900 dark:text-slate-100">
          {countryName} — şu an ne yapmalısınız? İşaretlenebilir kutucuklar →
        </p>
      </div>
    </Link>
  );
}
