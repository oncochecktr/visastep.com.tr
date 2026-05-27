"use client";

import Link from "next/link";
import { useState } from "react";
import { ResultDisclaimer } from "@/app/components/assessment/AssessmentDisclaimers";
import { runFranceFamilyAssessment } from "@/lib/visa-assessment/france-family-engine";
import type {
  FranceChildrenTraveling,
  FranceFamilyAssessmentInput,
  FranceFamilyAssessmentResult,
  FranceMarriageStatus,
  FranceSoleCustody,
  FranceSpouseStatus,
  FranceYesNoUnsure,
} from "@/lib/visa-assessment/france-family-types";
import { frTerm } from "@/lib/locales/france-glossary-tr";
import { RoadmapBanner } from "@/app/components/assessment/RoadmapBanner";
import { FR_FAMILY_REUNIFICATION_SOURCES } from "@/lib/visa-data/family-reunification/france/official-sources";

const INITIAL: FranceFamilyAssessmentInput = {
  spouse_status: "foreign_titre_18_months",
  marriage_status: "first_marriage",
  sponsor_residence_18_months: "yes",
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

const CHANNEL_LABELS = {
  vie_privee_france_visas: `${frTerm("viePrivee")} → ${frTerm("franceVisas")}`,
  regroupement_ofii_then_visas: `${frTerm("regroupement")} → ${frTerm("ofii")} → ${frTerm("franceVisas")}`,
  eu_family_route: `AB aile üyesi rotası → ${frTerm("franceVisas")}`,
} as const;

export function FranceFamilyAssessment() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FranceFamilyAssessmentInput>(INITIAL);
  const [result, setResult] = useState<FranceFamilyAssessmentResult | null>(null);

  const needsRegroupementChecks =
    form.spouse_status === "foreign_titre_18_months" || form.spouse_status === "refugee_status";
  const totalSteps = form.children_traveling === "yes" ? (needsRegroupementChecks ? 7 : 4) : needsRegroupementChecks ? 6 : 3;

  function set<K extends keyof FranceFamilyAssessmentInput>(
    key: K,
    val: FranceFamilyAssessmentInput[K],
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
    setResult(runFranceFamilyAssessment(form));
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
        <RoadmapBanner
          countryName="Fransa"
          countryCode="fr"
          href="/basvuru/uzun-donem/fransa"
        />

        <div className="mb-5 text-center">
          <span
            className={`inline-block rounded-full px-4 py-1.5 text-sm font-medium ${badge.className}`}
          >
            {badge.label}
          </span>
          <p className="mt-2 text-[11px] uppercase tracking-wide text-slate-500">
            {frTerm("ofii")} odaklı süreç
          </p>
          {result.disclaimer_tr ? (
            <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {result.disclaimer_tr}
            </p>
          ) : null}
        </div>

        <div className="mb-3 rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Başvuru yolu
          </p>
          <p className="text-sm font-medium text-navy-900 dark:text-slate-100">
            {CHANNEL_LABELS[result.application_channel]}
          </p>
        </div>

        <div className="mb-3 rounded-xl border border-gray-100 bg-white p-4">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Resmi adımlar
          </p>
          <ol className="space-y-3">
            {result.process_steps.map((s) => (
              <li key={s.order} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky-100 text-xs font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-200">
                  {s.order}
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{s.title_tr}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {s.body_tr}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mb-3 rounded-xl border border-sky-100 bg-sky-50/80 p-4 dark:border-sky-900/40 dark:bg-sky-950/20">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300">
            Çevrimiçi resmi formlar
          </p>
          <ul className="space-y-2">
            {FR_FAMILY_REUNIFICATION_SOURCES.slice(0, 4).map((source) => (
              <li key={source.href}>
                <Link
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-sky-700 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
                >
                  {source.label_tr} →
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
            Cerfa&apos;yı VisaStep&apos;te hazırlayın; gönderim resmi portallarda.{" "}
            <Link
              href="/basvuru/uzun-donem/fransa/partner"
              className="font-medium text-sky-700 underline dark:text-sky-400"
            >
              Form yardımcısı →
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
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-slate-800">
                      Fransızca tercüme
                    </span>
                  )}
                  {doc.apostille_required && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-slate-800">
                      Apostil
                    </span>
                  )}
                  {doc.required && (
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                      Zorunlu
                    </span>
                  )}
                </div>
                {doc.inclusion_reason ? (
                  <p className="mt-1 text-[11px] text-sky-700 dark:text-sky-400">{doc.inclusion_reason}</p>
                ) : null}
                {doc.notes ? (
                  <p className="mt-1 text-xs leading-snug text-gray-600 dark:text-slate-400">{doc.notes}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        {result.warnings.length > 0 && (
          <div className="mb-3 rounded-xl border border-amber-100 bg-amber-50 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Uyarılar
            </p>
            <ul className="space-y-2">
              {result.warnings.map((w, i) => (
                <li key={i} className="text-xs leading-relaxed text-amber-900/90 dark:text-amber-100/90">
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
                <li key={i} className="text-xs leading-relaxed text-red-900/90 dark:text-red-100/90">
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
      <>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
          Adım 1 / {totalSteps} — Fransa&apos;daki eş
        </p>
        <div className={card}>
          <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
            Eşiniz Fransa&apos;da hangi statüde?
          </p>
          <ChipSingle<FranceSpouseStatus>
            options={[
              { v: "french_citizen", l: "Fransız vatandaşı" },
              { v: "foreign_titre_18_months", l: "Oturma belgeli yabancı (18+ ay)" },
              { v: "eu_eea_citizen", l: "AB/AEA vatandaşı" },
              { v: "refugee_status", l: "Mülteci statüsü" },
              { v: "unsure", l: "Emin değilim" },
            ]}
            value={form.spouse_status}
            onChange={(v) => set("spouse_status", v)}
          />
        </div>
      </>
    );
  } else if (step === 2) {
    stepContent = (
      <>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
          Adım 2 / {totalSteps} — Evlilik
        </p>
        <div className={card}>
          <ChipSingle<FranceMarriageStatus>
            options={[
              { v: "first_marriage", l: "İlk evlilik" },
              { v: "previous_marriage_exists", l: "Önceki evlilik / boşanma var" },
            ]}
            value={form.marriage_status}
            onChange={(v) => set("marriage_status", v)}
          />
        </div>
      </>
    );
  } else if (needsRegroupementChecks && step === 3) {
    stepContent = (
      <>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
          Adım 3 / {totalSteps} — 18 ay ikamet
        </p>
        <div className={card}>
          <p className="mb-2 text-sm font-medium">Eş Fransa&apos;da en az 18 aydır düzenli ikamet ediyor mu?</p>
          <ChipSingle<FranceYesNoUnsure>
            options={[
              { v: "yes", l: "Evet" },
              { v: "no", l: "Hayır" },
              { v: "unsure", l: "Emin değilim" },
            ]}
            value={form.sponsor_residence_18_months}
            onChange={(v) => set("sponsor_residence_18_months", v)}
          />
        </div>
      </>
    );
  } else if (needsRegroupementChecks && step === 4) {
    stepContent = (
      <>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
          Adım 4 / {totalSteps} — Gelir
        </p>
        <div className={card}>
          <p className="mb-2 text-sm font-medium">Sponsor geliri {frTerm("smic")} üzerinde ve istikrarlı mı?</p>
          <ChipSingle<FranceYesNoUnsure>
            options={[
              { v: "yes", l: "Evet" },
              { v: "no", l: "Hayır" },
              { v: "unsure", l: "Emin değilim" },
            ]}
            value={form.sponsor_income}
            onChange={(v) => set("sponsor_income", v)}
          />
        </div>
      </>
    );
  } else if (needsRegroupementChecks && step === 5) {
    stepContent = (
      <>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
          Adım 5 / {totalSteps} — Konut
        </p>
        <div className={card}>
          <p className="mb-2 text-sm font-medium">Fransa&apos;da aileye uygun konut var mı?</p>
          <ChipSingle<FranceYesNoUnsure>
            options={[
              { v: "yes", l: "Evet" },
              { v: "no", l: "Hayır" },
              { v: "unsure", l: "Emin değilim" },
            ]}
            value={form.sponsor_housing}
            onChange={(v) => set("sponsor_housing", v)}
          />
        </div>
      </>
    );
  } else if (step === (needsRegroupementChecks ? 6 : 3)) {
    stepContent = (
      <>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
          Adım {needsRegroupementChecks ? 6 : 3} / {totalSteps} — Çocuk
        </p>
        <div className={card}>
          <ChipSingle<FranceChildrenTraveling>
            options={[
              { v: "yes", l: "Evet" },
              { v: "no", l: "Hayır" },
            ]}
            value={form.children_traveling}
            onChange={(v) => set("children_traveling", v)}
          />
        </div>
      </>
    );
  } else if (step === (needsRegroupementChecks ? 7 : 4) && form.children_traveling === "yes") {
    stepContent = (
      <>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
          Adım {totalSteps} / {totalSteps} — Velayet
        </p>
        <div className={card}>
          <ChipSingle<FranceSoleCustody>
            options={[
              { v: "yes", l: "Tek taraflı velayet" },
              { v: "no", l: "Hayır" },
              { v: "not_applicable", l: "Uygulanamaz" },
            ]}
            value={form.sole_custody}
            onChange={(v) => set("sole_custody", v)}
          />
        </div>
      </>
    );
  }

  const isLast =
    step === totalSteps ||
    (step === (needsRegroupementChecks ? 6 : 3) && form.children_traveling === "no");

  return (
    <div className="py-2">
      {step === 1 ? (
        <RoadmapBanner
          countryName="Fransa"
          countryCode="fr"
          href="/basvuru/uzun-donem/fransa"
        />
      ) : null}
      <Progress />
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
