"use client";

import Link from "next/link";
import { HomeSectionBackLink } from "@/app/components/navigation/HomeSectionBackLink";
import { SiteChrome } from "@/app/components/site/SiteChrome";
import { CountryRoadmapTimeline } from "@/app/components/application/roadmap/CountryRoadmapTimeline";
import { BELGIUM_WORK_ROADMAP } from "@/lib/visa-data/work-permit/belgium/roadmap";
import { BELGIUM_WORK_PERMIT_OFFICIAL_SOURCES } from "@/lib/visa-data/work-permit/belgium/official-sources";

export function BelgiumWorkPermitHub() {
  return (
    <SiteChrome>
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14 lg:max-w-3xl">
        <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          <HomeSectionBackLink />
          <span className="mx-2">/</span>
          <span className="text-slate-700 dark:text-slate-300">Belçika — çalışma izni yol haritası</span>
        </nav>

        <CountryRoadmapTimeline roadmap={BELGIUM_WORK_ROADMAP} />

        <hr className="my-10 border-slate-200 dark:border-slate-800" />

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Uygunluk testi</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Belçika çalışma izni için temel filtre hazır. Yakında Single Permit ve Blue Card rotalarında resmi evrak
            listesi ve bölge farklılıklarını daha detaylı anlatacağız.
          </p>
          <Link
            href="/degerlendirme/uzun-donem/belcika/calisma-izni"
            className="mt-4 inline-block text-sm font-medium text-sky-700 underline dark:text-sky-400"
          >
            Belçika çalışma izni testi →
          </Link>
        </div>

        <div className="mt-8 text-xs text-slate-500">
          <p className="font-semibold text-slate-600 dark:text-slate-400">Resmi kaynaklar</p>
          <ul className="mt-2 flex flex-col gap-1">
            {BELGIUM_WORK_PERMIT_OFFICIAL_SOURCES.map((source) => (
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

