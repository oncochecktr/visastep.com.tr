"use client";

import Link from "next/link";
import { HomeSectionBackLink } from "@/app/components/navigation/HomeSectionBackLink";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { CountryRoadmapTimeline } from "@/app/components/application/roadmap/CountryRoadmapTimeline";
import { GERMANY_SPOUSE_ROADMAP } from "@/lib/visa-data/family-reunification/roadmaps/germany";

const OFFICIAL_SOURCES = [
  {
    label_tr: "Bilgi notu 01F — eş birleşimi",
    href: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2769600-2769600",
  },
  {
    label_tr: "Konsolosluk portalı (digital.diplo.de)",
    href: "https://digital.diplo.de/",
  },
  {
    label_tr: "iDATA randevu",
    href: "https://www.idata.com.tr/de/tr/",
  },
] as const;

export function GermanyLongTermHub() {
  return (
    <SiteLayout>
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14 lg:max-w-3xl">
        <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          <HomeSectionBackLink />
          <span className="mx-2">/</span>
          <span className="text-slate-700 dark:text-slate-300">Almanya — yol haritası</span>
        </nav>

        <CountryRoadmapTimeline roadmap={GERMANY_SPOUSE_ROADMAP} />

        <hr className="my-10 border-slate-200 dark:border-slate-800" />

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Uygunluk testi + evrak listesi</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Almanya için rehberli form sihirbazı henüz yok; yol haritası ve kişiselleştirilmiş evrak listesi için
            testi kullanın.
          </p>
          <Link
            href="/degerlendirme/uzun-donem/almanya/aile-birlesimi"
            className="mt-4 inline-block text-sm font-medium text-sky-700 underline dark:text-sky-400"
          >
            Almanya aile birleşimi testi →
          </Link>
        </div>

        <div className="mt-8 text-xs text-slate-500">
          <p className="font-semibold text-slate-600 dark:text-slate-400">Resmi kaynaklar</p>
          <ul className="mt-2 flex flex-col gap-1">
            {OFFICIAL_SOURCES.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 underline dark:text-sky-400"
                >
                  {source.label_tr}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </SiteLayout>
  );
}
