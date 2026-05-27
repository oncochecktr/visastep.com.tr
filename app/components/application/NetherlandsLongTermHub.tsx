"use client";

import Link from "next/link";
import { SiteLayout } from "@/app/components/site/SiteLayout";
import {
  NETHERLANDS_LONG_TERM_CATEGORIES,
  netherlandsLongTermCategoryPath,
} from "@/lib/visa-data/long-term-forms/netherlands/categories";

function CategoryCard({
  title,
  description,
  href,
  available,
  badge,
}: {
  title: string;
  description: string;
  href: string;
  available: boolean;
  badge?: string;
}) {
  const className =
    "block rounded-2xl border border-slate-200/90 bg-white p-5 transition dark:border-slate-800/90 dark:bg-slate-950/10 " +
    (available
      ? "hover:border-sky-300 hover:shadow-sm dark:hover:border-sky-800"
      : "cursor-not-allowed opacity-75");

  const inner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-semibold leading-snug text-navy-900 dark:text-slate-50">{title}</h2>
        {available ? (
          <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
            {badge ?? "Form yardımcısı"}
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            Yakında
          </span>
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
      {available ? (
        <span className="mt-3 inline-block text-sm font-medium text-sky-700 dark:text-sky-400">
          Formunu doldur →
        </span>
      ) : null}
    </>
  );

  if (!available) {
    return <div className={className}>{inner}</div>;
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

export function NetherlandsLongTermHub() {
  return (
    <SiteLayout>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-sky-700 dark:hover:text-sky-400">
            Ana sayfa
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-700 dark:text-slate-300">Hollanda — form yardımcısı</span>
        </nav>

        <h1 className="text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
          Hollanda — oturma izni formu
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          IND resmi formları (9511 vb.) için rehberli doldurma. Kategorinizi seçin; yanıtlarınız yazdırılabilir
          özet olarak hazırlanır — resmi PDF&apos;i büyükelçilik/IND sürecine göre gönderirsiniz.
        </p>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
          Önce uygunluk testi mi?{" "}
          <Link
            href="/degerlendirme/uzun-donem/hollanda/aile-birlesimi"
            className="font-medium text-sky-700 underline underline-offset-2 dark:text-sky-400"
          >
            Hollanda aile birleşimi testi →
          </Link>
        </p>

        <ul className="mt-8 grid list-none gap-4">
          {NETHERLANDS_LONG_TERM_CATEGORIES.map((cat) => (
            <li key={cat.slug}>
              <CategoryCard
                title={cat.label_tr}
                description={cat.description_tr}
                href={netherlandsLongTermCategoryPath(cat.slug)}
                available={cat.form_available}
                badge={cat.slug === "partner" ? "Form 9511" : undefined}
              />
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs leading-relaxed text-slate-500 dark:text-slate-500">
          Kaynak: ind.nl — Form 9511 (2025/8). Nihai karar IND ve büyükelçiliktedir. VisaStep resmi makam değildir.
        </p>
      </main>
    </SiteLayout>
  );
}
