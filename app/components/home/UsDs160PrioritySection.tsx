"use client";

import Link from "next/link";
import type { HomeCopy } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { homeBtnOutlineClass, homeBtnPrimaryClass } from "./home-styles";

type Copy = HomeCopy["landingDs160"];

export function UsDs160PrioritySection({ copy }: { copy: Copy }) {
  const waHref = whatsappHref(copy.message);

  return (
    <section
      className="border-b border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950"
      aria-labelledby="us-ds160-priority-title"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,0.72fr)] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
              ABD Öncelikli Destek
            </p>
            <h2
              id="us-ds160-priority-title"
              className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50 sm:text-[1.65rem]"
            >
              ABD DS-160 formu ve randevu öncesi hazırlık
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              DS-160 formunu adım adım hazırlayın; randevu, belge ve mülakat öncesi bilgilerinizi aynı çizgide tutun.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className={homeBtnPrimaryClass}>
                {copy.cta} →
              </a>
              <Link href="/abd-ds160-formu" className={homeBtnOutlineClass}>
                DS-160 sayfası →
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              "DS-160 form alanları",
              "Randevu öncesi kontrol",
              "Mülakat tutarlılığı",
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-sky-200/80 bg-sky-50/70 px-4 py-3 text-sm font-semibold text-navy-900 dark:border-sky-900/40 dark:bg-sky-950/25 dark:text-slate-100"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
