"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type SectionBackNavProps = {
  href: string;
  label: string;
  hint?: string;
  showBrowserBack?: boolean;
  browserBackLabel?: string;
};

/** Değerlendirme / form sayfalarında standart geri dönüş */
export function SectionBackNav({
  href,
  label,
  hint = "Seçtiğiniz ülke ana sayfada aynı kalır.",
  showBrowserBack = true,
  browserBackLabel = "Önceki sayfa",
}: SectionBackNavProps) {
  const router = useRouter();

  return (
    <div className="mb-4 rounded-xl border border-slate-200/90 bg-slate-50/80 px-3.5 py-3 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link
          href={href}
          className="inline-flex min-h-[44px] items-center text-sm font-semibold text-sky-700 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
        >
          {label}
        </Link>
        {showBrowserBack ? (
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-600 underline decoration-slate-400/50 underline-offset-2 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
          >
            {browserBackLabel}
          </button>
        ) : null}
      </div>
      {hint ? (
        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{hint}</p>
      ) : null}
    </div>
  );
}
