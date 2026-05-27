"use client";

import { useState } from "react";
import { ResultDisclaimer } from "@/app/components/assessment/AssessmentDisclaimers";
import { RoadmapBanner } from "@/app/components/assessment/RoadmapBanner";
import { runNetherlandsFamilyAssessment } from "@/lib/visa-assessment/netherlands-family-engine";
import type {
  NetherlandsChildrenTraveling,
  NetherlandsFamilyAssessmentInput,
  NetherlandsFamilyAssessmentResult,
  NetherlandsIncomeStatus,
  NetherlandsInburgeringStatus,
  NetherlandsMvvStatus,
  NetherlandsRelationshipType,
  NetherlandsSoleCustody,
  NetherlandsSponsorStatus,
} from "@/lib/visa-assessment/netherlands-family-types";
import { nlTerm } from "@/lib/locales/netherlands-glossary-tr";

const OFFICIAL_SOURCE = "https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad";

const CHANNEL_LINKS = {
  embassy_mvv_then_ind: {
    label: `${nlTerm("nww")} → büyükelçilik ${nlTerm("mvv")} → ${nlTerm("ind")} postası`,
    href: "https://www.netherlandsworldwide.nl/country/turkiye/tr",
  },
  ind_sponsor: {
    label: `${nlTerm("ind")} — tanınmış sponsor başvurusu`,
    href: "https://ind.nl/en",
  },
  eu_verification: {
    label: `${nlTerm("euEea")} hukuku doğrulaması (Verification EU Law)`,
    href: "https://ind.nl/en/family",
  },
} as const;

const INITIAL: NetherlandsFamilyAssessmentInput = {
  sponsor_status: "dutch_citizen",
  relationship_type: "married",
  inburgering: "not_yet",
  sponsor_income: "yes",
  mvv_status: "mvv_required",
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

export function NetherlandsFamilyAssessment() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<NetherlandsFamilyAssessmentInput>(INITIAL);
  const [result, setResult] = useState<NetherlandsFamilyAssessmentResult | null>(null);

  const totalSteps = form.children_traveling === "yes" ? 7 : 6;

  function set<K extends keyof NetherlandsFamilyAssessmentInput>(
    key: K,
    val: NetherlandsFamilyAssessmentInput[K],
  ) {
    setForm((prev) => {
      const next = { ...prev, [key]: val };
      if (key === "sponsor_status" && val === "eu_eea_citizen") {
        next.sponsor_income = "not_applicable";
      }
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
    setResult(runNetherlandsFamilyAssessment(form));
  }

  function reset() {
    setResult(null);
    setStep(1);
    setForm(INITIAL);
  }

  function goNextFromStep6() {
    if (form.children_traveling === "yes") {
      setStep(7);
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
        <RoadmapBanner countryName="Hollanda" countryCode="nl" href="/basvuru/uzun-donem/hollanda" />
        <div className="mb-5 text-center">
          <span
            className={`inline-block rounded-full px-4 py-1.5 text-sm font-medium ${badge.className}`}
          >
            {badge.label}
          </span>
          <p className="mt-2 text-[11px] uppercase tracking-wide text-slate-500">
            {result.process_type === "ind_driven" ? `${nlTerm("ind")} odaklı süreç` : null}
          </p>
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
          <p className="text-sm font-medium text-navy-900 dark:text-slate-100">{channel.label}</p>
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
                        {doc.translation_language === "nl"
                          ? "Felemenkçe tercüme"
                          : "Tercüme gerekli"}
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
            ind.nl — {nlTerm("mvvResidence")} (Form 9511)
          </a>
        </p>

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
        <RoadmapBanner countryName="Hollanda" countryCode="nl" href="/basvuru/uzun-donem/hollanda" />
      ) : null}
      <Progress />

      {step === 1 && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 1 / {totalSteps} — Hollanda&apos;daki sponsor
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              Hollanda&apos;daki sponsor kim?
            </p>
            <ChipSingle<NetherlandsSponsorStatus>
              options={[
                { v: "dutch_citizen", l: "Hollanda vatandaşı" },
                { v: "residence_permit_holder", l: "Oturum izni sahibi" },
                { v: "eu_eea_citizen", l: `${nlTerm("euEea")} vatandaşı` },
                { v: "refugee_status", l: "Mülteci statüsü" },
              ]}
              value={form.sponsor_status}
              onChange={(v) => set("sponsor_status", v)}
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
            Adım 2 / {totalSteps} — İlişki türü
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              İlişki türü?
            </p>
            <ChipSingle<NetherlandsRelationshipType>
              options={[
                { v: "married", l: "Evli" },
                { v: "registered_partnership", l: "Kayıtlı ortaklık" },
                { v: "unmarried_partner", l: "Evlilik dışı birliktelik" },
              ]}
              value={form.relationship_type}
              onChange={(v) => set("relationship_type", v)}
            />
            <p className="mt-2 text-xs text-slate-500">
              Motor v1 yalnızca evli partner (Form 9511) yolunu tam destekler.
            </p>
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
            Adım 3 / {totalSteps} — {nlTerm("inburgeringExam")}
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              {nlTerm("inburgeringExam")} — geçtiniz mi?
            </p>
            <ChipSingle<NetherlandsInburgeringStatus>
              options={[
                { v: "passed", l: `Geçtim (${nlTerm("duo")})` },
                { v: "exempt", l: "Muafım" },
                { v: "not_yet", l: "Henüz yok" },
                { v: "unknown", l: "Bilmiyorum" },
              ]}
              value={form.inburgering}
              onChange={(v) => set("inburgering", v)}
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
            Adım 4 / {totalSteps} — Sponsor geliri
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              Sponsor geliri {nlTerm("ind")} asgari eşiğini karşılıyor mu?
            </p>
            <ChipSingle<NetherlandsIncomeStatus>
              options={[
                { v: "yes", l: "Evet" },
                { v: "no", l: "Hayır" },
                { v: "not_applicable", l: "Uygulanmaz (AB yolu vb.)" },
              ]}
              value={form.sponsor_income}
              onChange={(v) => set("sponsor_income", v)}
            />
          </div>
          <div className="mt-3 flex justify-between">
            <button type="button" className={btnBack} onClick={() => setStep(3)}>
              ← Geri
            </button>
            <button type="button" className={btnNext} onClick={() => setStep(5)}>
              Devam →
            </button>
          </div>
        </>
      )}

      {step === 5 && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 5 / {totalSteps} — {nlTerm("mvv")}
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              {nlTerm("mvv")} gerekli mi?
            </p>
            <ChipSingle<NetherlandsMvvStatus>
              options={[
                { v: "mvv_required", l: "Gerekli" },
                { v: "mvv_exempt", l: "Muaf" },
                { v: "unsure", l: "Emin değilim" },
              ]}
              value={form.mvv_status}
              onChange={(v) => set("mvv_status", v)}
            />
          </div>
          <div className="mt-3 flex justify-between">
            <button type="button" className={btnBack} onClick={() => setStep(4)}>
              ← Geri
            </button>
            <button type="button" className={btnNext} onClick={() => setStep(6)}>
              Devam →
            </button>
          </div>
        </>
      )}

      {step === 6 && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 6 / {totalSteps} — Çocuk
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              Çocuk da geliyor mu?
            </p>
            <ChipSingle<NetherlandsChildrenTraveling>
              options={[
                { v: "yes", l: "Evet" },
                { v: "no", l: "Hayır" },
              ]}
              value={form.children_traveling}
              onChange={(v) => set("children_traveling", v)}
            />
          </div>
          <div className="mt-3 flex justify-between">
            <button type="button" className={btnBack} onClick={() => setStep(5)}>
              ← Geri
            </button>
            <button type="button" className={btnNext} onClick={goNextFromStep6}>
              {form.children_traveling === "yes" ? "Devam →" : "Sonucu Gör →"}
            </button>
          </div>
        </>
      )}

      {step === 7 && form.children_traveling === "yes" && (
        <>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
            Adım 7 / {totalSteps} — Velayet
          </p>
          <div className={card}>
            <p className="mb-2 text-sm font-medium text-gray-800 dark:text-slate-200">
              Tek taraflı velayet var mı?
            </p>
            <ChipSingle<NetherlandsSoleCustody>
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
            <button type="button" className={btnBack} onClick={() => setStep(6)}>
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
