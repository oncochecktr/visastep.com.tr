"use client";

import Link from "next/link";
import { useState } from "react";
import { ResultDisclaimer } from "@/app/components/assessment/AssessmentDisclaimers";
import { RoadmapBanner } from "@/app/components/assessment/RoadmapBanner";
import { runSwitzerlandFamilyAssessment } from "@/lib/visa-assessment/switzerland-family-engine";
import type {
  SwitzerlandChildrenTraveling,
  SwitzerlandFamilyAssessmentInput,
  SwitzerlandFamilyAssessmentResult,
  SwitzerlandLanguageStatus,
  SwitzerlandMarriageStatus,
  SwitzerlandSoleCustody,
  SwitzerlandSpouseStatus,
  SwitzerlandYesNoUnsure,
} from "@/lib/visa-assessment/switzerland-family-types";
import { chTerm } from "@/lib/locales/switzerland-glossary-tr";
import {
  CH_FAMILY_REUNIFICATION_SOURCES,
  CH_VFS_TR_URL,
} from "@/lib/visa-data/family-reunification/switzerland/official-sources";

const INITIAL: SwitzerlandFamilyAssessmentInput = {
  spouse_status: "permit_b_c",
  marriage_status: "first_marriage",
  language_status: "no",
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

export function SwitzerlandFamilyAssessment() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<SwitzerlandFamilyAssessmentInput>(INITIAL);
  const [result, setResult] = useState<SwitzerlandFamilyAssessmentResult | null>(null);

  const needsSponsorChecks = form.spouse_status === "permit_b_c";
  const needsLanguage = form.spouse_status === "permit_b_c";

  let totalSteps = 2;
  if (needsLanguage) totalSteps += 1;
  if (needsSponsorChecks) totalSteps += 2;
  totalSteps += 1;
  if (form.children_traveling === "yes") totalSteps += 1;

  function set<K extends keyof SwitzerlandFamilyAssessmentInput>(
    key: K,
    val: SwitzerlandFamilyAssessmentInput[K],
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
    setResult(runSwitzerlandFamilyAssessment(form));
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

  const languageStep = needsLanguage ? 3 : -1;
  const incomeStep = needsSponsorChecks ? (needsLanguage ? 4 : 3) : -1;
  const housingStep = needsSponsorChecks ? (needsLanguage ? 5 : 4) : -1;
  const childrenStep =
    2 + (needsLanguage ? 1 : 0) + (needsSponsorChecks ? 2 : 0) + 1;
  const custodyStep = childrenStep + 1;

  if (result) {
    const badge = ELIGIBILITY_BADGE[result.eligibility];
    return (
      <div className="py-2">
        <RoadmapBanner
          countryName="İsviçre"
          countryCode="ch"
          href="/basvuru/uzun-donem/isvicre"
        />
        <div className="mb-5 text-center">
          <span
            className={`inline-block rounded-full px-4 py-1.5 text-sm font-medium ${badge.className}`}
          >
            {badge.label}
          </span>
          <p className="mt-2 text-[11px] uppercase tracking-wide text-slate-500">
            {chTerm("permitB")} — VFS / {chTerm("eda")}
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
            Konsolosluk / VFS (şahsen)
          </p>
          <a
            href={CH_VFS_TR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-medium text-sky-700 underline dark:text-sky-400"
          >
            VFS İsviçre Türkiye →
          </a>
        </div>

        <div className="mb-3 rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Resmi kaynaklar
          </p>
          <ul className="space-y-2">
            {CH_FAMILY_REUNIFICATION_SOURCES.slice(0, 4).map((source) => (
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
            <Link
              href="/basvuru/uzun-donem/isvicre/partner"
              className="font-medium text-sky-700 underline"
            >
              Başvuru formu hazırlığı →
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
                    <span className="rounded bg-slate-100 px-1.5 py-0.5">DE/FR/IT tercüme</span>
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
        <p className="mb-2 text-sm font-medium">Eşiniz İsviçre&apos;de hangi statüde?</p>
        <ChipSingle<SwitzerlandSpouseStatus>
          options={[
            { v: "swiss_citizen", l: "İsviçre vatandaşı" },
            { v: "permit_b_c", l: "B veya C izni" },
            { v: "permit_l", l: "L izni (kısa süreli)" },
            { v: "eu_eea_citizen", l: "AB/AEA vatandaşı" },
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
        <ChipSingle<SwitzerlandMarriageStatus>
          options={[
            { v: "first_marriage", l: "İlk evlilik" },
            { v: "previous_marriage_exists", l: "Önceki evlilik var" },
          ]}
          value={form.marriage_status}
          onChange={(v) => set("marriage_status", v)}
        />
      </div>
    );
  } else if (step === languageStep) {
    stepContent = (
      <div className={card}>
        <p className="mb-2 text-sm font-medium">Kanton dili (DE/FR/IT) — dil durumunuz?</p>
        <ChipSingle<SwitzerlandLanguageStatus>
          options={[
            { v: "yes_a1_certificate", l: "A1 sertifikam var" },
            { v: "course_enrolled", l: "Dil kursuna kayıtlıyım" },
            { v: "yes_but_expired", l: "Belge geçersiz / yetersiz" },
            { v: "no", l: "Henüz yok" },
          ]}
          value={form.language_status}
          onChange={(v) => set("language_status", v)}
        />
      </div>
    );
  } else if (step === incomeStep) {
    stepContent = (
      <div className={card}>
        <p className="mb-2 text-sm font-medium">Sponsor geliri yeterli mi?</p>
        <ChipSingle<SwitzerlandYesNoUnsure>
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
  } else if (step === housingStep) {
    stepContent = (
      <div className={card}>
        <p className="mb-2 text-sm font-medium">İsviçre&apos;de uygun konut var mı?</p>
        <ChipSingle<SwitzerlandYesNoUnsure>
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
  } else if (step === childrenStep) {
    stepContent = (
      <div className={card}>
        <p className="mb-2 text-sm font-medium">Çocuk(lar) da birlikte mi gelecek?</p>
        <ChipSingle<SwitzerlandChildrenTraveling>
          options={[
            { v: "yes", l: "Evet" },
            { v: "no", l: "Hayır" },
          ]}
          value={form.children_traveling}
          onChange={(v) => set("children_traveling", v)}
        />
      </div>
    );
  } else if (step === custodyStep && form.children_traveling === "yes") {
    stepContent = (
      <div className={card}>
        <ChipSingle<SwitzerlandSoleCustody>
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
    (step === childrenStep && form.children_traveling === "no");

  return (
    <div className="py-2">
      {step === 1 ? (
        <RoadmapBanner
          countryName="İsviçre"
          countryCode="ch"
          href="/basvuru/uzun-donem/isvicre"
        />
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
