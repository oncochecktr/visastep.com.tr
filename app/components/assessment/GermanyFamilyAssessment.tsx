"use client";

import { useState } from "react";
import { ResultDisclaimer } from "@/app/components/assessment/AssessmentDisclaimers";
import { RoadmapBanner } from "@/app/components/assessment/RoadmapBanner";
import { runGermanyFamilyAssessment } from "@/lib/visa-assessment/germany-family-engine";
import type {
  GermanyA1CertificateStatus,
  GermanyChildrenTraveling,
  GermanyFamilyAssessmentInput,
  GermanyFamilyAssessmentResult,
  GermanyMarriageStatus,
  GermanySoleCustody,
  GermanySpouseStatus,
} from "@/lib/visa-assessment/germany-family-types";

const OFFICIAL_SOURCE =
  "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2769600-2769600";

const CHANNEL_LINKS = {
  "digital.diplo.de": {
    label: "Konsolosluk Portalı üzerinden",
    href: "https://digital.diplo.de/",
  },
  idata: {
    label: "iDATA randevu sistemi üzerinden",
    href: "https://www.idata.com.tr/de/tr/",
  },
} as const;

const INITIAL: GermanyFamilyAssessmentInput = {
  spouse_status: "german_citizen",
  marriage_status: "first_marriage",
  a1_certificate: "no",
  children_traveling: "no",
  sole_custody: "not_applicable",
};

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition-all ${
        active
          ? "border-blue-600 bg-blue-600 text-white"
          : "border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-400"
      }`}
    >
      {label}
    </button>
  );
}

function ChipSingle<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { v: T; l: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <Chip
          key={o.v}
          label={o.l}
          active={value === o.v}
          onClick={() => onChange(o.v)}
        />
      ))}
    </div>
  );
}

const ELIGIBILITY_BADGE = {
  eligible: {
    label: "Başvuruya Uygun",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
  conditional: {
    label: "Koşullu — Eksik Var",
    className:
      "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
  },
  blocked: {
    label: "Engel Tespit Edildi",
    className: "bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-300",
  },
} as const;

export function GermanyFamilyAssessment() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<GermanyFamilyAssessmentInput>(INITIAL);
  const [result, setResult] = useState<GermanyFamilyAssessmentResult | null>(
    null,
  );

  const totalSteps = form.children_traveling === "yes" ? 5 : 4;

  function set<K extends keyof GermanyFamilyAssessmentInput>(
    key: K,
    val: GermanyFamilyAssessmentInput[K],
  ) {
    setForm((prev) => {
      const next = { ...prev, [key]: val };
      if (key === "children_traveling") {
        next.sole_custody =
          val === "yes" ? prev.sole_custody === "not_applicable" ? "no" : prev.sole_custody : "not_applicable";
      }
      return next;
    });
  }

  function analyze() {
    setResult(runGermanyFamilyAssessment(form));
  }

  function reset() {
    setResult(null);
    setStep(1);
    setForm(INITIAL);
  }

  function goNextFromStep4() {
    if (form.children_traveling === "yes") {
      setStep(5);
    } else {
      analyze();
    }
  }

  const Progress = () => (
    <div className="mb-5 flex gap-1">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((i) => (
        <div
          key={i}
          className={`h-0.5 flex-1 rounded-full transition-all ${
            i < step
              ? "bg-sky-600"
              : i === step
                ? "bg-sky-300"
                : "bg-slate-200 dark:bg-slate-700"
          }`}
        />
      ))}
    </div>
  );

  const card = "rounded-xl border border-gray-100 bg-white p-4";
  const btnNext =
    "rounded-lg bg-blue-600 px-5 py-2 text-sm text-white transition hover:bg-blue-700";
  const btnBack =
    "rounded-lg border border-gray-200 bg-white px-5 py-2 text-sm transition hover:bg-gray-50";

  if (result) {
    const badge = ELIGIBILITY_BADGE[result.eligibility];
    const channel = CHANNEL_LINKS[result.application_channel];

    return (
      <div className="py-2">
        <RoadmapBanner countryName="Almanya" countryCode="de" href="/basvuru/uzun-donem/almanya" />
        <div className="mb-5 text-center">
          <span
            className={`inline-block rounded-full px-4 py-1.5 text-sm font-medium ${badge.className}`}
          >
            {badge.label}
          </span>
          {result.disclaimer_tr && (
            <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {result.disclaimer_tr}
            </p>
          )}
        </div>

        <div className="mb-3 rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Başvuru kanalı
          </p>
          <p className="text-sm font-medium text-navy-900 dark:text-slate-100">
            {channel.label}
          </p>
          <a
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-medium text-sky-700 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
          >
            {channel.href.replace(/^https:\/\//, "")} →
          </a>
        </div>

        <div className="mb-3 rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Gerekli evraklar ({result.required_documents.length})
          </p>
          {result.required_documents.length === 0 ? (
            <p className="text-xs text-gray-400">Listelenecek belge yok.</p>
          ) : (
            <ul className="space-y-3">
              {result.required_documents.map((doc) => (
                <li
                  key={doc.id}
                  className="border-b border-gray-50 pb-3 last:border-0 last:pb-0"
                >
                  <p className="text-sm font-medium text-gray-800 dark:text-slate-200">
                    {doc.title_tr}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-gray-500">
                    {doc.translation_required && (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-slate-800">
                        Almanca tercüme
                      </span>
                    )}
                    {doc.apostille_required && (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-slate-800">
                        Apostil gerekli
                      </span>
                    )}
                    {doc.required && (
                      <span className="rounded bg-blue-50 px-1.5 py-0.5 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                        Zorunlu
                      </span>
                    )}
                  </div>
                  {doc.inclusion_reason && (
                    <p className="mt-1 text-[11px] text-sky-700 dark:text-sky-400">
                      {doc.inclusion_reason}
                    </p>
                  )}
                  {doc.notes && (
                    <p className="mt-1 text-xs leading-snug text-gray-600 dark:text-slate-400">
                      {doc.notes}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {result.warnings.length > 0 && (
          <div className="mb-3 rounded-xl border border-amber-100 bg-amber-50 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Uyarılar
            </p>
            <ul className="space-y-2">
              {result.warnings.map((w, i) => (
                <li
                  key={i}
                  className="text-xs leading-relaxed text-amber-900/90 dark:text-amber-100/90"
                >
                  {w}
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.blocking_issues.length > 0 && (
          <div className="mb-3 rounded-xl border border-red-100 bg-red-50 p-4 dark:border-red-900/40 dark:bg-red-950/20">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-400">
              Engeller
            </p>
            <ul className="space-y-2">
              {result.blocking_issues.map((b, i) => (
                <li
                  key={i}
                  className="text-xs leading-relaxed text-red-900/90 dark:text-red-100/90"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}

        <ResultDisclaimer />

        <p className="mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400">
          Resmi kaynak:{" "}
          <a
            href={OFFICIAL_SOURCE}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-700 underline underline-offset-2 dark:text-sky-400"
          >
            tuerkei.diplo.de — Bilgi Notu 01F
          </a>
        </p>

        {result.source_urls.length > 1 && (
          <p className="mt-1 text-center text-[11px] text-slate-500 dark:text-slate-400">
            Çocuk evrakları:{" "}
            <a
              href={result.source_urls[1]}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sky-700 underline underline-offset-2 dark:text-sky-400"
            >
              tuerkei.diplo.de — çocuklar
            </a>
          </p>
        )}

        <div className="mt-5 text-center">
          <button type="button" onClick={reset} className={btnBack}>
            Sıfırdan başla
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-2">
      {step === 1 ? (
        <RoadmapBanner countryName="Almanya" countryCode="de" href="/basvuru/uzun-donem/almanya" />
      ) : null}
      <Progress />

      {step === 1 && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 1 / {totalSteps} — Almanya&apos;daki yakınınız
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              Almanya&apos;daki yakınınız kim?
            </p>
            <ChipSingle<GermanySpouseStatus>
              options={[
                { v: "german_citizen", l: "Alman vatandaşı" },
                {
                  v: "turkish_national_residence_permit",
                  l: "Türk vatandaşı (oturum izni)",
                },
                {
                  v: "foreign_national_residence_permit",
                  l: "Diğer ülke vatandaşı (oturum izni)",
                },
                { v: "refugee_status", l: "Mülteci statüsü" },
              ]}
              value={form.spouse_status}
              onChange={(v) => set("spouse_status", v)}
            />
          </div>
          <div className="mt-3 flex justify-end">
            <button type="button" className={btnNext} onClick={() => setStep(2)}>
              Devam →
            </button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 2 / {totalSteps} — Evlilik
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              Evlilik durumu?
            </p>
            <ChipSingle<GermanyMarriageStatus>
              options={[
                { v: "first_marriage", l: "İlk evlilik" },
                {
                  v: "previous_marriage_exists",
                  l: "Önceki evlilik/boşanma/vefat var",
                },
              ]}
              value={form.marriage_status}
              onChange={(v) => set("marriage_status", v)}
            />
          </div>
          <div className="mt-3 flex justify-between">
            <button type="button" className={btnBack} onClick={() => setStep(1)}>
              ← Geri
            </button>
            <button type="button" className={btnNext} onClick={() => setStep(3)}>
              Devam →
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 3 / {totalSteps} — A1 Almanca
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              A1 Almanca sertifikanız?
            </p>
            <ChipSingle<GermanyA1CertificateStatus>
              options={[
                {
                  v: "yes_goethe_or_osd",
                  l: "Var — Goethe veya ÖSD (12 aydan yeni)",
                },
                { v: "yes_but_expired", l: "Var — ama 12 aydan eski" },
                { v: "yes_other_provider", l: "Var — başka kurum" },
                { v: "no", l: "Yok" },
              ]}
              value={form.a1_certificate}
              onChange={(v) => set("a1_certificate", v)}
            />
          </div>
          <div className="mt-3 flex justify-between">
            <button type="button" className={btnBack} onClick={() => setStep(2)}>
              ← Geri
            </button>
            <button type="button" className={btnNext} onClick={() => setStep(4)}>
              Devam →
            </button>
          </div>
        </>
      )}

      {step === 4 && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 4 / {totalSteps} — Çocuk
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              Çocuk da geliyor mu?
            </p>
            <ChipSingle<GermanyChildrenTraveling>
              options={[
                { v: "yes", l: "Evet" },
                { v: "no", l: "Hayır" },
              ]}
              value={form.children_traveling}
              onChange={(v) => set("children_traveling", v)}
            />
          </div>
          <div className="mt-3 flex justify-between">
            <button type="button" className={btnBack} onClick={() => setStep(3)}>
              ← Geri
            </button>
            <button type="button" className={btnNext} onClick={goNextFromStep4}>
              {form.children_traveling === "yes" ? "Devam →" : "Sonucu Gör →"}
            </button>
          </div>
        </>
      )}

      {step === 5 && form.children_traveling === "yes" && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 5 / {totalSteps} — Velayet
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              Tek taraflı velayet var mı?
            </p>
            <ChipSingle<GermanySoleCustody>
              options={[
                { v: "yes", l: "Evet" },
                { v: "no", l: "Hayır" },
                { v: "not_applicable", l: "Uygulanamaz" },
              ]}
              value={form.sole_custody}
              onChange={(v) => set("sole_custody", v)}
            />
          </div>
          <div className="mt-3 flex justify-between">
            <button type="button" className={btnBack} onClick={() => setStep(4)}>
              ← Geri
            </button>
            <button type="button" className={btnNext} onClick={analyze}>
              Sonucu Gör →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
