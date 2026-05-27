"use client";

import { notFound } from "next/navigation";
import { AssessmentComingSoon } from "@/app/components/assessment/AssessmentComingSoon";
import {
  LongTermFormWizard,
  getLongTermPackForCategory,
} from "@/app/components/application/LongTermFormWizard";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { getAustriaLongTermCategory } from "@/lib/visa-data/long-term-forms/austria/categories";

export function AustriaLongTermCategoryClient({ kategori }: { kategori: string }) {
  const category = getAustriaLongTermCategory(kategori);
  if (!category) notFound();

  const hubHref = "/basvuru/uzun-donem/avusturya";

  if (!category.form_available || !category.route_type) {
    return (
      <SiteLayout>
        <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
          <AssessmentComingSoon
            title={`${category.label_tr} — hazırlanıyor`}
            body="Bu rota için form paketi henüz eklenmedi."
            backHref={hubHref}
            backLabel="← Avusturya yol haritası"
          />
        </main>
      </SiteLayout>
    );
  }

  const pack = getLongTermPackForCategory("at", category.route_type);
  if (!pack) notFound();

  return (
    <LongTermFormWizard
      pack={pack}
      storageKey={`visastep-longterm-draft-v1-at-${category.slug}`}
      pageTitle={category.label_tr}
      breadcrumb={{ hubHref, hubLabel: "Avusturya" }}
    />
  );
}
