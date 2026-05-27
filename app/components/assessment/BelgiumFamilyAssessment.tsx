"use client";

import Link from "next/link";
import { useState } from "react";
import { ResultDisclaimer } from "@/app/components/assessment/AssessmentDisclaimers";
import { RoadmapBanner } from "@/app/components/assessment/RoadmapBanner";
import { runBelgiumFamilyAssessment } from "@/lib/visa-assessment/belgium-family-engine";
import type {
  BelgiumChildrenTraveling,
  BelgiumFamilyAssessmentInput,
  BelgiumFamilyAssessmentResult,
  BelgiumMarriageStatus,
  BelgiumSoleCustody,
  BelgiumSpouseStatus,
  BelgiumYesNoUnsure,
} from "@/lib/visa-assessment/belgium-family-types";
import { beTerm } from "@/lib/locales/belgium-glossary-tr";
import { BE_FAMILY_REUNIFICATION_SOURCES, BE_VOW_URL } from "@/lib/visa-data/family-reunification/belgium/official-sources";

const INITIAL: BelgiumFamilyAssessmentInput = {
  spouse_status: "foreign_residence",
  marriage_status: "first_marriage",
  sponsor_income: "yes",
  sponsor_housing: "yes",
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
        <Chip key={o.v} label={o.l} active={value === o.v} onClick={() => onChange(o.v)} />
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

export function BelgiumFamilyAssessment() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<BelgiumFamilyAssessmentInput>(INITIAL);
  const [result, setResult] = useState<BelgiumFamilyAssessmentResult | null>(null);

  const needsSponsorChecks =
    form.spouse_status === "foreign_residence" || form.spouse_status === "refugee_status";
  const totalSteps =
    form.children_traveling === "yes"
      ? needsSponsorChecks
        ? 6
        : 4
      : needsSponsorChecks
        ? 5
        : 3;

  function set<K extends keyof BelgiumFamilyAssessmentInput>(
    key: K,
    val: BelgiumFamilyAssessmentInput[K],
  ) {
    setForm((prev) => {
      const next = { ...prev, [key]: val };
      if (key === "children_traveling") {
        next.sole_custody =
          val === "yes"
            ? prev.sole_custody === "not_applicable"
              ? "no"
              : prev.sole_custody
            : "not_applicable";
      }
      return next;
    });
  }

  function analyze() {
    setResult(runBelgiumFamilyAssessment(form));
  }

  function reset() {
    setResult(null);
    setStep(1);
    setForm(INITIAL);
  }

  const Progress = () => (
    <div className="mb-5 flex gap-1">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((i) => (
        <div
          key={i}
          className={`h-0.5 flex-1 rounded-full transition-all ${
            i < step ? "bg-sky-600" : i === step ? "bg-sky-300" : "bg-slate-200 dark:bg-slate-700"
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
    return (
      <div className="py-2">
        <RoadmapBanner countryName="Belçika" countryCode="be" href="/basvuru/uzun-donem/belcika" />
        <div className="mb-5 text-center">
          <span
            className={`inline-block rounded-full px-4 py-1.5 text-sm font-medium ${badge.className}`}
          >
            {badge.label}
          </span>
          <p className="mt-2 text-[11px] uppercase tracking-wide text-slate-500">
            {beTerm("visaD")} — {beTerm("vow")} + {beTerm("vfs")}
          </p>
          {result.disclaimer_tr ? (
            <p className="mt-3 text-xs leading-relaxed text-slate-500">{result.disclaimer_tr}</p>
          ) : null}
        </div>

        <div className="mb-3 rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Başvuru kanalı
          </p>
          <p className="text-sm font-medium text-navy-900 dark:text-slate-100">
            {beTerm("vow")} → {beTerm("vfs")}
          </p>
          <a
            href={BE_VOW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-medium text-sky-700 underline dark:text-sky-400"
          >
            visaonweb.diplomatie.be →
          </a>
        </div>

        <div className="mb-3 rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Resmi kaynaklar
          </p>
          <ul className="space-y-2">
            {BE_FAMILY_REUNIFICATION_SOURCES.slice(0, 4).map((source) => (
              <li key={source.href}>
                <Link
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-sky-700 underline dark:text-sky-400"
                >
                  {source.label_tr} →
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-slate-600">
            <Link href="/basvuru/uzun-donem/belcika/partner" className="font-medium text-sky-700 underline">
              VOW form hazırlığı →
            </Link>
          </p>
        </div>

        <div className="mb-3 rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Gerekli evraklar ({result.required_documents.length})
          </p>
          <ul className="space-y-3">
            {result.required_documents.map((doc) => (
              <li key={doc.id} className="border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                <p className="text-sm font-medium text-gray-800 dark:text-slate-200">{doc.title_tr}</p>
                <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-gray-500">
                  {doc.translation_required && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5">FR/NL/DE tercüme</span>
                  )}
                  {doc.apostille_required && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5">Apostil</span>
                  )}
                  {doc.required && (
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-blue-700">Zorunlu</span>
                  )}
                </div>
                {doc.inclusion_reason ? (
                  <p className="mt-1 text-[11px] text-sky-700">{doc.inclusion_reason}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        {result.warnings.length > 0 && (
          <div className="mb-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
            <p className="mb-2 text-[11px] font-semibold uppercase text-amber-700">Uyarılar</p>
            <ul className="space-y-2">
              {result.warnings.map((w, i) => (
                <li key={i} className="text-xs text-amber-900/90">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.blocking_issues.length > 0 && (
          <div className="mb-3 rounded-xl border border-red-100 bg-red-50 p-4">
            <p className="mb-2 text-[11px] font-semibold uppercase text-red-700">Engeller</p>
            <ul className="space-y-2">
              {result.blocking_issues.map((b, i) => (
                <li key={i} className="text-xs text-red-900/90">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}

        <ResultDisclaimer />
        <div className="mt-5 text-center">
          <button type="button" onClick={reset} className={btnBack}>
            Sıfırdan başla
          </button>
        </div>
      </div>
    );
  }

  let stepContent: React.ReactNode = null;

  if (step === 1) {
    stepContent = (
      <div className={card}>
        <p className="mb-2 text-sm font-medium">Eşiniz Belçika&apos;da hangi statüde?</p>
        <ChipSingle<BelgiumSpouseStatus>
          options={[
            { v: "belgian_citizen", l: "Belçika vatandaşı" },
            { v: "foreign_residence", l: "Oturma belgeli yabancı" },
            { v: "eu_eea_citizen", l: "AB/AEA vatandaşı" },
            { v: "refugee_status", l: "Mülteci statüsü" },
            { v: "unsure", l: "Emin değilim" },
          ]}
          value={form.spouse_status}
          onChange={(v) => set("spouse_status", v)}
        />
      </div>
    );
  } else if (step === 2) {
    stepContent = (
      <div className={card}>
        <ChipSingle<BelgiumMarriageStatus>
          options={[
            { v: "first_marriage", l: "İlk evlilik" },
            { v: "previous_marriage_exists", l: "Önceki evlilik var" },
          ]}
          value={form.marriage_status}
          onChange={(v) => set("marriage_status", v)}
        />
      </div>
    );
  } else if (needsSponsorChecks && step === 3) {
    stepContent = (
      <div className={card}>
        <p className="mb-2 text-sm font-medium">Sponsor geliri yeterli ve istikrarlı mı?</p>
        <ChipSingle<BelgiumYesNoUnsure>
          options={[
            { v: "yes", l: "Evet" },
            { v: "no", l: "Hayır" },
            { v: "unsure", l: "Emin değilim" },
          ]}
          value={form.sponsor_income}
          onChange={(v) => set("sponsor_income", v)}
        />
      </div>
    );
  } else if (needsSponsorChecks && step === 4) {
    stepContent = (
      <div className={card}>
        <p className="mb-2 text-sm font-medium">Belçika&apos;da uygun konut var mı?</p>
        <ChipSingle<BelgiumYesNoUnsure>
          options={[
            { v: "yes", l: "Evet" },
            { v: "no", l: "Hayır" },
            { v: "unsure", l: "Emin değilim" },
          ]}
          value={form.sponsor_housing}
          onChange={(v) => set("sponsor_housing", v)}
        />
      </div>
    );
  } else if (step === (needsSponsorChecks ? 5 : 3)) {
    stepContent = (
      <div className={card}>
        <ChipSingle<BelgiumChildrenTraveling>
          options={[
            { v: "yes", l: "Evet" },
            { v: "no", l: "Hayır" },
          ]}
          value={form.children_traveling}
          onChange={(v) => set("children_traveling", v)}
        />
      </div>
    );
  } else if (step === (needsSponsorChecks ? 6 : 4) && form.children_traveling === "yes") {
    stepContent = (
      <div className={card}>
        <ChipSingle<BelgiumSoleCustody>
          options={[
            { v: "yes", l: "Tek taraflı velayet" },
            { v: "no", l: "Hayır" },
            { v: "not_applicable", l: "Uygulanamaz" },
          ]}
          value={form.sole_custody}
          onChange={(v) => set("sole_custody", v)}
        />
      </div>
    );
  }

  const isLast =
    step === totalSteps ||
    (step === (needsSponsorChecks ? 5 : 3) && form.children_traveling === "no");

  return (
    <div className="py-2">
      {step === 1 ? (
        <RoadmapBanner countryName="Belçika" countryCode="be" href="/basvuru/uzun-donem/belcika" />
      ) : null}
      <Progress />
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
        Adım {step} / {totalSteps}
      </p>
      {stepContent}
      <div className="mt-3 flex justify-between">
        {step > 1 ? (
          <button type="button" className={btnBack} onClick={() => setStep((s) => s - 1)}>
            ← Geri
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          className={btnNext}
          onClick={() => {
            if (isLast) analyze();
            else setStep((s) => s + 1);
          }}
        >
          {isLast ? "Sonucu Gör →" : "Devam →"}
        </button>
      </div>
    </div>
  );
}
