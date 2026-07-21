import {
  CZECHIA_EMPLOYEE_CARD_GUIDE,
  type CzechiaGuideSection,
} from "@/lib/visa-data/work-permit/czechia/employee-card-guide";
import { CZECHIA_EMPLOYEE_CARD_PRIMARY_SOURCES } from "@/lib/visa-data/work-permit/czechia/official-sources";

function GuideSection({ section }: { section: CzechiaGuideSection }) {
  return (
    <section id={section.id} className="scroll-mt-24">
      <h3 className="text-base font-semibold text-navy-900 dark:text-slate-50">{section.title}</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {section.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
        Kaynak:{" "}
        <a
          href={section.source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-sky-700 underline underline-offset-2 dark:text-sky-400"
        >
          {section.source.label_tr}
        </a>
      </p>
    </section>
  );
}

export function CzechiaOfficialSourceBanner() {
  return (
    <div
      id="resmi-kaynaklar"
      className="scroll-mt-20 rounded-2xl border border-sky-200/90 bg-sky-50/60 px-4 py-4 dark:border-sky-900/50 dark:bg-sky-950/20 sm:px-5 sm:py-5"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-900 dark:text-sky-200">
        Kaynak — Çek Cumhuriyeti resmi kurumları
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        VisaStep resmi makam değildir. Bu sayfa,{" "}
        <span className="font-medium">Çek Dışişleri Bakanlığı</span> ve{" "}
        <span className="font-medium">Yabancılar için resmi portal (ipc.gov.cz)</span> bilgisinin sadeleştirilmiş
        rehberidir — &ldquo;biz diyoruz ki&rdquo; değil, resmi kaynaklara göre özetlenmiştir.
      </p>
      <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {CZECHIA_EMPLOYEE_CARD_PRIMARY_SOURCES.map((source) => (
          <li key={source.href}>
            <a
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-sky-200/90 bg-white px-3 py-1.5 text-xs font-medium text-sky-900 transition hover:border-sky-300 hover:bg-sky-50 dark:border-sky-800 dark:bg-slate-950/40 dark:text-sky-200 dark:hover:border-sky-700"
            >
              {source.label_tr} →
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CzechiaEmployeeCardGuide() {
  const guide = CZECHIA_EMPLOYEE_CARD_GUIDE;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">{guide.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{guide.intro}</p>
      </div>

      <div className="space-y-7">
        {guide.sections.map((section) => (
          <GuideSection key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
}
