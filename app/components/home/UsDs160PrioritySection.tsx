"use client";

import Link from "next/link";
import type { HomeCopy } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { homeBtnOutlineClass, homeBtnPrimaryClass } from "./home-styles";

type Copy = HomeCopy["landingDs160"];

export function UsDs160PrioritySection({ copy }: { copy: Copy }) {
  const waHref = whatsappHref(copy.message);
  const supportPoints = [
    "2021'den beri operasyon deneyimi",
    "DS-160 kontrol listesi",
    "Randevu öncesi belge kontrolü",
    "Sonuç garantisi verilmez",
  ];

  return (
    <section
      className="home-soft-motion relative overflow-hidden border-b border-sky-200/80 bg-[linear-gradient(135deg,#f4f9ff_0%,#ffffff_48%,#fff6f6_100%)] dark:border-slate-800 dark:bg-[linear-gradient(135deg,#07111f_0%,#020617_58%,#190b12_100%)]"
      aria-labelledby="us-ds160-priority-title"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500/70 via-white to-sky-600/75"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 rounded-2xl border border-sky-200/75 bg-white/72 p-5 shadow-lg shadow-sky-950/[0.05] backdrop-blur-sm dark:border-sky-900/35 dark:bg-slate-950/45 dark:shadow-none sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,0.72fr)] lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-sky-800 dark:border-sky-900/50 dark:bg-sky-950/35 dark:text-sky-300">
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
            <p className="mt-3 max-w-2xl rounded-lg border border-slate-200/80 bg-white/65 px-3 py-2 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-950/35 dark:text-slate-400">
              VisaStep resmi kurum değildir; DS-160 hazırlık ve kontrol desteği sunar. Başvuru kararı ilgili konsolosluğa aittir.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className={homeBtnPrimaryClass}>
                {copy.cta} →
              </a>
              <Link href="/abd-ds160-formu" className={homeBtnOutlineClass}>
                DS-160 sayfası →
              </Link>
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {supportPoints.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/85 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm shadow-sky-900/[0.03] dark:border-slate-800 dark:bg-slate-950/30 dark:text-slate-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              "DS-160 form alanları",
              "Randevu öncesi hata kontrolü",
              "Mülakat bilgisi tutarlılığı",
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-sky-200/90 bg-sky-50/85 px-4 py-3 text-sm font-semibold text-navy-900 shadow-sm shadow-sky-900/[0.03] transition duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-md dark:border-sky-900/40 dark:bg-sky-950/25 dark:text-slate-100 dark:hover:bg-slate-900"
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
