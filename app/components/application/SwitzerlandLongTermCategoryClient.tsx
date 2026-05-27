"use client";

import { notFound } from "next/navigation";
import { AssessmentComingSoon } from "@/app/components/assessment/AssessmentComingSoon";
import {
  LongTermFormWizard,
  getLongTermPackForCategory,
} from "@/app/components/application/LongTermFormWizard";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { getSwitzerlandLongTermCategory } from "@/lib/visa-data/long-term-forms/switzerland/categories";

export function SwitzerlandLongTermCategoryClient({ kategori }: { kategori: string }) {
  const category = getSwitzerlandLongTermCategory(kategori);
  if (!category) notFound();

  const hubHref = "/basvuru/uzun-donem/isvicre";

  if (!category.form_available || !category.route_type) {
    return (
      <SiteLayout>
        <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
          <AssessmentComingSoon
            title={`${category.label_tr} — hazırlanıyor`}
            body="Bu rota için form paketi henüz eklenmedi."
            backHref={hubHref}
            backLabel="← İsviçre yol haritası"
          />
        </main>
      </SiteLayout>
    );
  }

  const pack = getLongTermPackForCategory("ch", category.route_type);
  if (!pack) notFound();

  return (
    <LongTermFormWizard
      pack={pack}
      storageKey={`visastep-longterm-draft-v1-ch-${category.slug}`}
      pageTitle={category.label_tr}
      breadcrumb={{ hubHref, hubLabel: "İsviçre" }}
    />
  );
}
