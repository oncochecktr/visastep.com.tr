"use client";

import { useMemo, useState } from "react";
import {
  CZECHIA_WORK_ROUTES_TR,
  type CzechiaWorkRouteId,
} from "../../../../lib/visa-data/work-permit/czechia/routes";
import { CZECHIA_WORK_PERMIT_OFFICIAL_SOURCES } from "../../../../lib/visa-data/work-permit/czechia/official-sources";

type AnswerState = {
  hasOffer: "yes" | "no" | "notSure";
  profile: "blueCollar" | "specialist" | "seasonal";
  hasAccommodationProof: "yes" | "no" | "notSure";
  hasDegree: "yes" | "no" | "notSure";
  salaryLevel: "high" | "normal" | "notSure";
  viaAgency: "yes" | "no" | "notSure";
};

const defaultAnswers: AnswerState = {
  hasOffer: "notSure",
  profile: "blueCollar",
  hasAccommodationProof: "notSure",
  hasDegree: "notSure",
  salaryLevel: "notSure",
  viaAgency: "notSure",
};

type RouteScore = { id: CzechiaWorkRouteId; score: number; blocked?: string };

function computeRoutes(a: AnswerState): RouteScore[] {
  const base: Record<CzechiaWorkRouteId, RouteScore> = {
    employeeCard: { id: "employeeCard", score: 0 },
    blueCard: { id: "blueCard", score: 0 },
    seasonal: { id: "seasonal", score: 0 },
    special: { id: "special", score: 0 },
  };

  // Offer is key for sponsored routes
  if (a.hasOffer === "yes") {
    base.employeeCard.score += 35;
    base.blueCard.score += 20;
    base.seasonal.score += 15;
  } else if (a.hasOffer === "no") {
    base.employeeCard.score -= 25;
    base.blueCard.score -= 25;
    base.seasonal.score -= 15;
    base.special.score += 5;
  }

  // Profile
  if (a.profile === "blueCollar") {
    base.employeeCard.score += 35;
    base.seasonal.score += 10;
    base.blueCard.score -= 10;
  } else if (a.profile === "specialist") {
    base.blueCard.score += 30;
    base.employeeCard.score += 10;
  } else if (a.profile === "seasonal") {
    base.seasonal.score += 40;
    base.employeeCard.score += 10;
  }

  // Accommodation proof is often required for Employee Card
  if (a.hasAccommodationProof === "yes") {
    base.employeeCard.score += 20;
    base.seasonal.score += 10;
  } else if (a.hasAccommodationProof === "no") {
    base.employeeCard.score -= 25;
    base.seasonal.score -= 15;
  }

  // Degree & salary for Blue Card
  if (a.hasDegree === "yes") base.blueCard.score += 20;
  if (a.hasDegree === "no") base.blueCard.score -= 20;
  if (a.salaryLevel === "high") base.blueCard.score += 30;
  if (a.salaryLevel === "normal") base.blueCard.score -= 5;

  // Agency insight (boost employee card)
  if (a.viaAgency === "yes") base.employeeCard.score += 15;
  if (a.viaAgency === "no") base.employeeCard.score -= 2;

  return Object.values(base).sort((x, y) => y.score - x.score);
}

function OptionGroup<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { id: T; title: string; hint?: string }[];
}) {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/20 sm:p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
      <div className="mt-3 grid gap-2">
        {options.map((opt) => {
          const active = opt.id === value;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={[
                "rounded-xl border px-4 py-3 text-left transition",
                active
                  ? "border-violet-300 bg-violet-50/70 dark:border-violet-700/50 dark:bg-violet-950/30"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/10 dark:hover:border-slate-700",
              ].join(" ")}
              aria-pressed={active}
            >
              <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">{opt.title}</p>
              {opt.hint ? (
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{opt.hint}</p>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RouteCard({ id, badge }: { id: CzechiaWorkRouteId; badge: string }) {
  const r = CZECHIA_WORK_ROUTES_TR[id];
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-navy-900 dark:text-slate-50">{r.title}</h3>
        <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-900 dark:bg-violet-950/50 dark:text-violet-200">
          {badge}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{r.oneLiner}</p>
    </div>
  );
}

export function CzechiaWorkPermitAssessment() {
  const [answers, setAnswers] = useState<AnswerState>(defaultAnswers);
  const [step, setStep] = useState(0);

  const steps = useMemo(
    () =>
      [
        {
          render: (
            <OptionGroup
              label="Çekya’da iş teklifi / sözleşme var mı?"
              value={answers.hasOffer}
              onChange={(v) => setAnswers((p) => ({ ...p, hasOffer: v }))}
              options={[
                { id: "yes", title: "Evet var", hint: "Employee Card / Blue Card güçlenir." },
                { id: "no", title: "Hayır yok", hint: "Önce iş bulma adımı gerekir." },
                { id: "notSure", title: "Bilmiyorum", hint: "Ajans/işverenle netleşir." },
              ]}
            />
          ),
        },
        {
          render: (
            <OptionGroup
              label="Sen hangi profile daha yakınsın?"
              value={answers.profile}
              onChange={(v) => setAnswers((p) => ({ ...p, profile: v }))}
              options={[
                { id: "blueCollar", title: "Mavi yaka", hint: "Depo, üretim, lojistik, operatör…" },
                { id: "specialist", title: "Uzman / yüksek nitelik", hint: "Mühendis, yazılım, teknik uzman…" },
                { id: "seasonal", title: "Sezonluk", hint: "Tarım / kısa dönem geçici işler." },
              ]}
            />
          ),
        },
        {
          render: (
            <OptionGroup
              label="Konaklama kanıtı gösterebilir misin?"
              value={answers.hasAccommodationProof}
              onChange={(v) => setAnswers((p) => ({ ...p, hasAccommodationProof: v }))}
              options={[
                { id: "yes", title: "Evet", hint: "Employee Card’da sık istenir." },
                { id: "no", title: "Hayır", hint: "Bu, başvuruyu zorlaştırabilir." },
                { id: "notSure", title: "Bilmiyorum", hint: "Ajans/işveren bazen yardımcı olur." },
              ]}
            />
          ),
        },
        {
          render: (
            <OptionGroup
              label="Üniversite diploman var mı?"
              value={answers.hasDegree}
              onChange={(v) => setAnswers((p) => ({ ...p, hasDegree: v }))}
              options={[
                { id: "yes", title: "Evet", hint: "Blue Card için önemli olabilir." },
                { id: "no", title: "Hayır", hint: "Employee Card daha olası." },
                { id: "notSure", title: "Bilmiyorum", hint: "Denklik/durum sonradan netleşir." },
              ]}
            />
          ),
        },
        {
          render: (
            <OptionGroup
              label="Maaş seviyesi nasıl?"
              value={answers.salaryLevel}
              onChange={(v) => setAnswers((p) => ({ ...p, salaryLevel: v }))}
              options={[
                { id: "high", title: "Yüksek (Blue Card gibi)", hint: "Ortalamanın ~1.5x’i gibi eşik konuşuluyor." },
                { id: "normal", title: "Normal", hint: "Employee Card daha olası olabilir." },
                { id: "notSure", title: "Bilmiyorum", hint: "Sözleşmede netleşir." },
              ]}
            />
          ),
        },
        {
          render: (
            <OptionGroup
              label="Ajans/işe alım firması üzerinden mi gidiyorsun?"
              value={answers.viaAgency}
              onChange={(v) => setAnswers((p) => ({ ...p, viaAgency: v }))}
              options={[
                { id: "yes", title: "Evet", hint: "Çekya’da ajans modeli yaygın." },
                { id: "no", title: "Hayır", hint: "Direkt şirket üzerinden." },
                { id: "notSure", title: "Bilmiyorum", hint: "İlan/işveren yapısına göre." },
              ]}
            />
          ),
        },
      ] as const,
    [answers],
  );

  const ranking = useMemo(() => computeRoutes(answers), [answers]);
  const top = ranking[0];
  const alt1 = ranking[1];
  const alt2 = ranking[2];

  const totalSteps = steps.length;
  const isResult = step >= totalSteps;
  const goNext = () => setStep((s) => Math.min(s + 1, totalSteps));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-sky-200/90 bg-sky-50/60 px-4 py-4 dark:border-sky-900/50 dark:bg-sky-950/20">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-900 dark:text-sky-200">
          Resmi kaynaklara göre
        </p>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          Bu test resmi karar değildir. Employee Card ve diğer rotalar{" "}
          <a
            href="https://mzv.gov.cz/jnp/en/information_for_aliens/long_stay_visa/employment_card.html"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-800 underline dark:text-sky-400"
          >
            Çek Dışişleri
          </a>{" "}
          ile{" "}
          <a
            href="https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permits/employee-card/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-800 underline dark:text-sky-400"
          >
            ipc.gov.cz
          </a>{" "}
          üzerinden doğrulanmalıdır.
        </p>
      </div>

      <div className="rounded-2xl border border-violet-200/90 bg-violet-50/60 p-5 dark:border-violet-900/40 dark:bg-violet-950/15">
        <p className="text-xs font-semibold uppercase tracking-wide text-violet-900 dark:text-violet-200">Çok basit test</p>
        <h2 className="mt-2 text-lg font-semibold text-navy-900 dark:text-slate-50">Çekya’da hangi yol daha yakın?</h2>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
          Çekya daha <span className="font-semibold">sponsor odaklı</span> ve sistematik. Bu test hızlı bir filtre.
        </p>
      </div>

      {!isResult ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Adım {step + 1} / {totalSteps}
            </p>
            <button
              type="button"
              onClick={() => {
                setAnswers(defaultAnswers);
                setStep(0);
              }}
              className="text-xs font-semibold text-slate-600 underline underline-offset-2 hover:text-slate-800 dark:text-slate-300 dark:hover:text-slate-100"
            >
              Sıfırla
            </button>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-violet-500/70 transition-all duration-300 dark:bg-violet-400/70"
              style={{ width: `${Math.round(((step + 1) / totalSteps) * 100)}%` }}
            />
          </div>

          {steps[step]?.render}

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 0}
              className={[
                "rounded-xl border px-4 py-2.5 text-sm font-semibold transition",
                step === 0
                  ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/20 dark:text-slate-600"
                  : "border-slate-300 bg-white text-navy-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/10 dark:text-slate-100 dark:hover:bg-slate-900/30",
              ].join(" ")}
            >
              ← Geri
            </button>
            <button
              type="button"
              onClick={goNext}
              className="rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-navy-900/10 transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              İleri →
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Sonuç</p>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
              Bu resmi karar değil. Sana en yakın yolu bulmak için hızlı bir filtre.
            </p>
          </div>

          {top ? <RouteCard id={top.id} badge="En uygun" /> : null}

          <details className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <summary className="cursor-pointer text-sm font-semibold text-navy-900 dark:text-slate-50">
              Alternatif yolları göster
            </summary>
            <div className="mt-4 grid gap-4">
              {alt1 ? <RouteCard id={alt1.id} badge="Alternatif" /> : null}
              {alt2 ? <RouteCard id={alt2.id} badge="Alternatif" /> : null}
            </div>
          </details>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Resmi kaynaklar</p>
            <ul className="mt-3 flex flex-col gap-1 text-sm">
              {CZECHIA_WORK_PERMIT_OFFICIAL_SOURCES.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sky-700 underline dark:text-sky-400">
                    {s.label_tr}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setStep(0)}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/10 dark:text-slate-100 dark:hover:bg-slate-900/30"
          >
            ← Sorulara dön
          </button>
        </div>
      )}
    </div>
  );
}

