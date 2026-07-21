"use client";

import Link from "next/link";
import { HomeSectionBackLink } from "@/app/components/navigation/HomeSectionBackLink";
import { SiteChrome } from "@/app/components/site/SiteChrome";
import {
  CzechiaEmployeeCardGuide,
  CzechiaOfficialSourceBanner,
} from "@/app/components/application/CzechiaEmployeeCardGuide";
import { CountryRoadmapTimeline } from "@/app/components/application/roadmap/CountryRoadmapTimeline";
import { CZECHIA_WORK_ROADMAP } from "@/lib/visa-data/work-permit/czechia/roadmap";
import { CZECHIA_WORK_PERMIT_OFFICIAL_SOURCES } from "@/lib/visa-data/work-permit/czechia/official-sources";

export function CzechiaLongTermHub() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14 lg:max-w-3xl">
        <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          <HomeSectionBackLink />
          <span className="mx-2">/</span>
          <span className="text-slate-700 dark:text-slate-300">Çekya — çalışma izni</span>
        </nav>

        <CzechiaOfficialSourceBanner />

        <div className="mt-8">
          <CzechiaEmployeeCardGuide />
        </div>

        <hr className="my-10 border-slate-200 dark:border-slate-800" />

        <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">Adım adım yol haritası</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Employee Card, EU Blue Card ve kısa dönem rotalar için kontrol listesi. Her adımda resmi kaynağı doğrulayın.
        </p>
        <div className="mt-6">
          <CountryRoadmapTimeline roadmap={CZECHIA_WORK_ROADMAP} />
        </div>

        <hr className="my-10 border-slate-200 dark:border-slate-800" />

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Uygunluk testi</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Employee Card mı, Blue Card mı? Hızlı filtre — resmi karar değildir; sonucu yol haritası ve resmi kaynaklarla
            doğrulayın.
          </p>
          <Link
            href="/degerlendirme/uzun-donem/cekya/calisma-izni"
            className="mt-4 inline-block text-sm font-medium text-sky-700 underline dark:text-sky-400"
          >
            Çekya çalışma izni testi →
          </Link>
        </div>

        <div className="mt-8 text-xs text-slate-500">
          <p className="font-semibold text-slate-600 dark:text-slate-400">Tüm resmi bağlantılar</p>
          <ul className="mt-2 flex flex-col gap-1">
            {CZECHIA_WORK_PERMIT_OFFICIAL_SOURCES.map((source) => (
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
    </SiteChrome>
  );
}
