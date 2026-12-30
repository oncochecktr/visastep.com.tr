import Link from "next/link";
import {
  UZUN_DONEM_COUNTRIES,
  uzunDonemTestPath,
  type UzunDonemCountrySlug,
} from "@/lib/assessment/navigation";
import { homeSectionClass, homeSectionInnerClass } from "./home-styles";

const FAMILY_ROADMAP_SLUGS: UzunDonemCountrySlug[] = [
  "almanya",
  "hollanda",
  "belcika",
  "fransa",
  "avusturya",
  "isvicre",
];

/**
 * SSR iç link ağı — aile birleşimi bölümü ülke seçimine göre client-side
 * link verdiği için tarayıcılar tüm aile birleşimi sayfalarına ulaşabilsin.
 */
export function FamilyRoadmapNav() {
  const countries = UZUN_DONEM_COUNTRIES.filter((c) => FAMILY_ROADMAP_SLUGS.includes(c.slug));

  return (
    <nav
      className={`${homeSectionClass} -mt-px border-t border-slate-100 bg-white py-8 dark:border-slate-800 dark:bg-slate-950 sm:py-10`}
      aria-labelledby="family-roadmaps-title"
    >
      <div className={homeSectionInnerClass}>
        <h3
          id="family-roadmaps-title"
          className="text-sm font-semibold text-navy-900 dark:text-slate-50"
        >
          Aile birleşimi uygunluk testleri ve yol haritaları
        </h3>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Almanya, Hollanda, Belçika, Fransa, Avusturya ve İsviçre için test ve başvuru rehberi.
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 md:grid-cols-6">
          {countries.map((country) => (
            <li key={country.slug} className="flex flex-col gap-1">
              <Link
                href={uzunDonemTestPath(country.slug, "aile-birlesimi")}
                className="text-sm text-slate-700 underline decoration-slate-300 underline-offset-2 transition hover:text-amber-900 hover:decoration-amber-400 dark:text-slate-300 dark:hover:text-amber-200"
              >
                {country.name} testi
              </Link>
              <Link
                href={`/basvuru/uzun-donem/${country.slug}`}
                className="text-xs text-slate-500 underline decoration-slate-300 underline-offset-2 transition hover:text-amber-800 dark:text-slate-400"
              >
                {country.name} yol haritası
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
