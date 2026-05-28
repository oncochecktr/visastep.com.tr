"use client";

import { useMemo, useState } from "react";
import { BELGIUM_WORK_ROUTES_TR, type BelgiumWorkRouteId } from "@/lib/visa-data/work-permit/belgium/routes";
import { BELGIUM_WORK_PERMIT_OFFICIAL_SOURCES } from "@/lib/visa-data/work-permit/belgium/official-sources";

type AnswerState = {
  hasOffer: "yes" | "no" | "notSure";
  profile: "specialist" | "blueCollar" | "seasonal";
  hasDegree: "yes" | "no" | "notSure";
  salaryLevel: "high" | "normal" | "notSure";
  employerReady: "yes" | "no" | "notSure";
};

const defaultAnswers: AnswerState = {
  hasOffer: "notSure",
  profile: "blueCollar",
  hasDegree: "notSure",
  salaryLevel: "notSure",
  employerReady: "notSure",
};

type RouteScore = { id: BelgiumWorkRouteId; score: number };

function computeRoutes(a: AnswerState): RouteScore[] {
  const base: Record<BelgiumWorkRouteId, RouteScore> = {
    singlePermit: { id: "singlePermit", score: 0 },
    blueCard: { id: "blueCard", score: 0 },
    seasonal: { id: "seasonal", score: 0 },
    other: { id: "other", score: 0 },
  };

  if (a.hasOffer === "yes") {
    base.singlePermit.score += 35;
    base.blueCard.score += 20;
    base.seasonal.score += 10;
  } else if (a.hasOffer === "no") {
    base.singlePermit.score -= 25;
    base.blueCard.score -= 25;
    base.seasonal.score -= 15;
    base.other.score += 5;
  }

  if (a.employerReady === "yes") base.singlePermit.score += 20;
  if (a.employerReady === "no") base.singlePermit.score -= 15;

  if (a.profile === "blueCollar") {
    base.singlePermit.score += 25;
    base.seasonal.score += 10;
    base.blueCard.score -= 10;
  } else if (a.profile === "specialist") {
    base.blueCard.score += 30;
    base.singlePermit.score += 10;
  } else {
    base.seasonal.score += 35;
    base.singlePermit.score += 10;
  }

  if (a.hasDegree === "yes") base.blueCard.score += 15;
  if (a.hasDegree === "no") base.blueCard.score -= 10;

  if (a.salaryLevel === "high") base.blueCard.score += 30;
  if (a.salaryLevel === "normal") base.blueCard.score -= 5;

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

function RouteCard({ id, badge }: { id: BelgiumWorkRouteId; badge: string }) {
  const r = BELGIUM_WORK_ROUTES_TR[id];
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

export function BelgiumWorkPermitAssessment() {
  const [answers, setAnswers] = useState<AnswerState>(defaultAnswers);
  const [step, setStep] = useState(0);

  const steps = useMemo(
    () =>
      [
        {
          render: (
            <OptionGroup
              label="Belçika’dan iş teklifi var mı?"
              value={answers.hasOffer}
              onChange={(v) => setAnswers((p) => ({ ...p, hasOffer: v }))}
              options={[
                { id: "yes", title: "Evet var", hint: "Single Permit / Blue Card güçlenir." },
                { id: "no", title: "Hayır yok", hint: "Önce iş bulma adımı gerekir." },
                { id: "notSure", title: "Bilmiyorum", hint: "İşverenle netleşir." },
              ]}
            />
          ),
        },
        {
          render: (
            <OptionGroup
              label="Profilin hangisine daha yakın?"
              value={answers.profile}
              onChange={(v) => setAnswers((p) => ({ ...p, profile: v }))}
              options={[
                { id: "blueCollar", title: "Mavi yaka", hint: "Sponsorlu Single Permit daha yaygın." },
                { id: "specialist", title: "Uzman / yüksek nitelik", hint: "Blue Card konuşulabilir." },
                { id: "seasonal", title: "Sezonluk / kısa dönem", hint: "Kısa süreli rotalar." },
              ]}
            />
          ),
        },
        {
          render: (
            <OptionGroup
              label="İşveren süreçleri yönetmeye hazır mı?"
              value={answers.employerReady}
              onChange={(v) => setAnswers((p) => ({ ...p, employerReady: v }))}
              options={[
                { id: "yes", title: "Evet", hint: "Single Permit için kritik." },
                { id: "no", title: "Hayır", hint: "Sponsorlu rotayı zorlaştırır." },
                { id: "notSure", title: "Bilmiyorum", hint: "İşverenle konuşmak gerekir." },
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
                { id: "yes", title: "Evet", hint: "Blue Card için güçlü sinyal." },
                { id: "no", title: "Hayır", hint: "Single Permit daha olası." },
                { id: "notSure", title: "Bilmiyorum", hint: "Denklik/durum netleşir." },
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
                { id: "high", title: "Yüksek (Blue Card gibi)", hint: "Maaş eşiği şartı belirleyicidir." },
                { id: "normal", title: "Normal", hint: "Single Permit daha olası olabilir." },
                { id: "notSure", title: "Bilmiyorum", hint: "Sözleşmede netleşir." },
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
      <div className="rounded-2xl border border-violet-200/90 bg-violet-50/60 p-5 dark:border-violet-900/40 dark:bg-violet-950/15">
        <p className="text-xs font-semibold uppercase tracking-wide text-violet-900 dark:text-violet-200">Çok basit test</p>
        <h2 className="mt-2 text-lg font-semibold text-navy-900 dark:text-slate-50">Belçika’da hangi yol daha yakın?</h2>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
          Belçika çoğunlukla <span className="font-semibold">sponsor</span> odaklıdır. Bu test hızlı bir filtre.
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
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">Bu resmi karar değil. Hızlı bir filtre.</p>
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
              {BELGIUM_WORK_PERMIT_OFFICIAL_SOURCES.map((s) => (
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

