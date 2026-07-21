"use client";

export function OtherVisaSupportsIntro() {
  return (
    <section className="relative overflow-hidden border-y border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f8fbff_46%,#f7fff8_100%)] py-8 dark:border-slate-800 dark:bg-[linear-gradient(135deg,#020617_0%,#07111f_58%,#06130b_100%)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300 to-transparent"
        aria-hidden
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 lg:grid-cols-[0.62fr_1fr] lg:items-center lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
            Alt hizmetler
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
            Diğer vize destekleri
          </h2>
        </div>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          ABD DS-160 ana odağımız. Schengen fuar takibi, aile birleşimi, çalışma izni ve dilekçe destekleri
          aşağıda ayrı bloklar halinde devam eder; mevcut bilgiler silinmeden daha düzenli sunulur.
        </p>
      </div>
    </section>
  );
}
