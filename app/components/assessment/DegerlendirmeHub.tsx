"use client";

import { useMemo, useSyncExternalStore } from "react";
import { AssessmentNavCard } from "@/app/components/assessment/AssessmentNavCard";
import { assessmentCopy } from "@/lib/locales/assessment";
import { DEGERLENDIRME_PATHS } from "@/lib/assessment/navigation";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

export function DegerlendirmeHub() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => assessmentCopy[locale], [locale]);

  return (
    <>
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-[1.65rem] dark:text-slate-50">
          {t.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Kısa dönem Schengen ve uzun dönem (oturum, çalışma, aile birleşimi) için ayrı
          uygunluk testleri. Her test kendi resmi kaynaklarına dayanır; nihai karar yetkili
          makamdadır.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <AssessmentNavCard
          href={DEGERLENDIRME_PATHS.schengen}
          title="Schengen — kısa dönem"
          description="Turistik, ticari veya kısa süreli Schengen başvuruları için profil ve hazırlık özeti."
          badge="Mevcut"
        />
        <AssessmentNavCard
          href={DEGERLENDIRME_PATHS.uzunDonem}
          title="Uzun dönem"
          description="Oturum, çalışma izni ve aile birleşimi. Ülke seçin; test türünü (çalışma / aile) belirleyin."
          badge="Almanya açık"
        />
      </div>
    </>
  );
}
