"use client";

import { notFound } from "next/navigation";
import { AssessmentComingSoon } from "@/app/components/assessment/AssessmentComingSoon";
import {
  LongTermFormWizard,
  getLongTermPackForCategory,
} from "@/app/components/application/LongTermFormWizard";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import { getNetherlandsLongTermCategory } from "@/lib/visa-data/long-term-forms/netherlands/categories";
import Link from "next/link";

export function NetherlandsLongTermCategoryClient({ kategori }: { kategori: string }) {
  const category = getNetherlandsLongTermCategory(kategori);

  if (!category) {
    notFound();
  }

  const hubHref = "/basvuru/uzun-donem/hollanda";

  if (!category.form_available || !category.route_type) {
    return (
      <SiteLayout>
        <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
          <nav className="mb-6 text-sm text-slate-500">
            <Link href={hubHref} className="hover:text-sky-700">
              ← Hollanda kategorileri
            </Link>
          </nav>
          <AssessmentComingSoon
            title={`${category.label_tr} — hazırlanıyor`}
            body="Bu rota için rehberli form paketi henüz eklenmedi. Uygunluk testi ve evrak listesi için aile birleşimi testine bakabilirsiniz."
            backHref={hubHref}
            backLabel="← Kategori listesi"
          />
          <p className="mt-6 text-center text-sm">
            <Link
              href="/degerlendirme/uzun-donem/hollanda/aile-birlesimi"
              className="font-medium text-sky-700 underline dark:text-sky-400"
            >
              Uygunluk testine git →
            </Link>
          </p>
        </main>
      </SiteLayout>
    );
  }

  const pack = getLongTermPackForCategory("nl", category.route_type);
  if (!pack) {
    notFound();
  }

  const storageKey = `visastep-longterm-draft-v1-nl-${category.slug}`;

  return (
    <LongTermFormWizard
      pack={pack}
      storageKey={storageKey}
      pageTitle={category.label_tr}
      breadcrumb={{ hubHref, hubLabel: "Hollanda" }}
    />
  );
}
