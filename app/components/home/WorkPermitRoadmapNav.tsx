import Link from "next/link";
import {
  DEGERLENDIRME_PATHS,
  UZUN_DONEM_WORK_PERMIT_ROADMAP_COUNTRIES,
  uzunDonemWorkPermitRoadmapPath,
} from "@/lib/assessment/navigation";
import { homeSectionClass, homeSectionInnerClass } from "./home-styles";

/**
 * SSR iç link ağı — SEO audit ve tarayıcılar tüm /calisma-izni yol haritalarına ulaşabilsin.
 * (WorkPermitSection yalnızca seçili ülkeye client-side link verir.)
 */
export function WorkPermitRoadmapNav() {
  return (
    <nav
      className={`${homeSectionClass} -mt-px border-t border-slate-100 bg-slate-50/80 py-8 dark:border-slate-800 dark:bg-slate-900/40 sm:py-10`}
      aria-labelledby="work-permit-roadmaps-title"
    >
      <div className={homeSectionInnerClass}>
        <h3
          id="work-permit-roadmaps-title"
          className="text-sm font-semibold text-navy-900 dark:text-slate-50"
        >
          Tüm ülke çalışma izni yol haritaları
        </h3>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Resmi süreç adımları ve belgeler — ülke seçerek başvuru rehberine gidin.{" "}
          <Link
            href={DEGERLENDIRME_PATHS.uzunDonem}
            className="font-medium text-violet-800 underline decoration-violet-300 underline-offset-2 dark:text-violet-300"
          >
            Uygunluk testleri
          </Link>
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {UZUN_DONEM_WORK_PERMIT_ROADMAP_COUNTRIES.map((country) => (
            <li key={country.slug}>
              <Link
                href={uzunDonemWorkPermitRoadmapPath(country.slug)}
                className="text-sm text-slate-700 underline decoration-slate-300 underline-offset-2 transition hover:text-violet-900 hover:decoration-violet-400 dark:text-slate-300 dark:hover:text-violet-200"
              >
                {country.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
