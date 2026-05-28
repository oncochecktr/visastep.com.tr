"use client";

import { useMemo, useState } from "react";
import { NETHERLANDS_WORK_ROUTES_TR, type NetherlandsWorkRouteId } from "@/lib/visa-data/work-permit/netherlands/routes";
import { NETHERLANDS_WORK_PERMIT_OFFICIAL_SOURCES } from "@/lib/visa-data/work-permit/netherlands/official-sources";

type AnswerState = {
  hasOffer: "yes" | "no" | "notSure";
  sponsorEmployer: "yes" | "no" | "notSure";
  profile: "specialist" | "blueCollar" | "other";
  salaryLevel: "high" | "normal" | "notSure";
  hasDegree: "yes" | "no" | "notSure";
};

const defaultAnswers: AnswerState = {
  hasOffer: "notSure",
  sponsorEmployer: "notSure",
  profile: "specialist",
  salaryLevel: "notSure",
  hasDegree: "notSure",
};

type RouteScore = { id: NetherlandsWorkRouteId; score: number };

function computeRoutes(a: AnswerState): RouteScore[] {
  const base: Record<NetherlandsWorkRouteId, RouteScore> = {
    highlySkilled: { id: "highlySkilled", score: 0 },
    gvva: { id: "gvva", score: 0 },
    twv: { id: "twv", score: 0 },
    blueCard: { id: "blueCard", score: 0 },
    other: { id: "other", score: 0 },
  };

  if (a.hasOffer === "yes") {
    base.highlySkilled.score += 30;
    base.gvva.score += 20;
    base.twv.score += 10;
    base.blueCard.score += 15;
  } else if (a.hasOffer === "no") {
    base.highlySkilled.score -= 25;
    base.gvva.score -= 20;
    base.twv.score -= 15;
    base.blueCard.score -= 25;
    base.other.score += 10;
  }

  if (a.sponsorEmployer === "yes") {
    base.highlySkilled.score += 25;
    base.gvva.score += 15;
  } else if (a.sponsorEmployer === "no") {
    base.highlySkilled.score -= 20;
    base.gvva.score -= 10;
    base.other.score += 5;
  }

  if (a.profile === "specialist") {
    base.highlySkilled.score += 25;
    base.blueCard.score += 20;
  } else if (a.profile === "blueCollar") {
    base.twv.score += 15;
    base.gvva.score += 10;
    base.highlySkilled.score -= 10;
    base.blueCard.score -= 10;
  } else {
    base.other.score += 10;
  }

  if (a.salaryLevel === "high") {
    base.blueCard.score += 35;
    base.highlySkilled.score += 10;
  } else if (a.salaryLevel === "normal") {
    base.blueCard.score -= 5;
  }

  if (a.hasDegree === "yes") base.blueCard.score += 15;
  if (a.hasDegree === "no") base.blueCard.score -= 10;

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

function RouteCard({ id, badge }: { id: NetherlandsWorkRouteId; badge: string }) {
  const r = NETHERLANDS_WORK_ROUTES_TR[id];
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

export function NetherlandsWorkPermitAssessment() {
  const [answers, setAnswers] = useState<AnswerState>(defaultAnswers);
  const [step, setStep] = useState(0);

  const steps = useMemo(
    () =>
      [
        {
          render: (
            <OptionGroup
              label="Hollanda’dan iş teklifi var mı?"
              value={answers.hasOffer}
              onChange={(v) => setAnswers((p) => ({ ...p, hasOffer: v }))}
              options={[
                { id: "yes", title: "Evet var", hint: "Sponsorlu rotalar güçlenir." },
                { id: "no", title: "Hayır yok", hint: "Önce iş bulma adımı gerekir." },
                { id: "notSure", title: "Bilmiyorum", hint: "İşverenle netleşir." },
              ]}
            />
          ),
        },
        {
          render: (
            <OptionGroup
              label="Sponsor işveren var mı?"
              value={answers.sponsorEmployer}
              onChange={(v) => setAnswers((p) => ({ ...p, sponsorEmployer: v }))}
              options={[
                { id: "yes", title: "Evet", hint: "Highly Skilled gibi rotalar için kritik." },
                { id: "no", title: "Hayır", hint: "Rota seçimini etkiler." },
                { id: "notSure", title: "Bilmiyorum", hint: "Şirketin IND sponsor olup olmadığı önemli." },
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
                { id: "specialist", title: "Uzman / yüksek nitelik", hint: "Highly Skilled / Blue Card öne çıkabilir." },
                { id: "blueCollar", title: "Mavi yaka", hint: "GVVA/TWV gibi senaryolar konuşulabilir." },
                { id: "other", title: "Diğer / özel durum", hint: "Startup/araştırma/iç transfer gibi." },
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
                { id: "high", title: "Yüksek", hint: "Blue Card için kritik olabilir." },
                { id: "normal", title: "Normal", hint: "Highly Skilled daha olası olabilir." },
                { id: "notSure", title: "Bilmiyorum", hint: "Sözleşmede netleşir." },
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
                { id: "no", title: "Hayır", hint: "Blue Card zayıflayabilir." },
                { id: "notSure", title: "Bilmiyorum", hint: "Denklik/durum netleşir." },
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
        <h2 className="mt-2 text-lg font-semibold text-navy-900 dark:text-slate-50">Hollanda’da hangi yol daha yakın?</h2>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
          Hollanda’da süreç çoğunlukla <span className="font-semibold">IND + sponsor işveren</span> odaklıdır.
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
              {NETHERLANDS_WORK_PERMIT_OFFICIAL_SOURCES.map((s) => (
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

