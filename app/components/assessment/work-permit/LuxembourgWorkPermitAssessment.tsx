"use client";

import { useMemo, useState } from "react";
import { LUXEMBOURG_WORK_ROUTES_TR, type LuxembourgWorkRouteId } from "@/lib/visa-data/work-permit/luxembourg/routes";

type Answers = {
  hasEmployer: "yes" | "no" | "";
  hasDegree: "yes" | "no" | "";
  highSalary: "yes" | "no" | "";
  isReadyDocs: "yes" | "no" | "";
};

const DEFAULT_ANSWERS: Answers = {
  hasEmployer: "",
  hasDegree: "",
  highSalary: "",
  isReadyDocs: "",
};

type SimpleOption = { id: "yes" | "no"; label: string };

function SimpleOptionGroup({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: readonly SimpleOption[];
  value: "yes" | "no" | "";
  onChange: (v: "yes" | "no") => void;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">{title}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((o) => {
          const active = value === o.id;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => onChange(o.id)}
              className={[
                "rounded-2xl border px-4 py-3 text-left text-sm transition",
                active
                  ? "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-700 dark:bg-sky-950/40 dark:text-sky-100"
                  : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/10 dark:text-slate-200 dark:hover:bg-slate-900/30",
              ].join(" ")}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SimpleRouteCard({
  title,
  subtitle,
  isTop,
  pros,
  cons,
}: {
  title: string;
  subtitle: string;
  isTop?: boolean;
  pros: readonly string[];
  cons: readonly string[];
}) {
  return (
    <div
      className={[
        "rounded-2xl border p-5",
        isTop
          ? "border-sky-200 bg-sky-50/60 dark:border-sky-800 dark:bg-sky-950/30"
          : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/10",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">{title}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>
        {isTop ? (
          <span className="shrink-0 rounded-full bg-sky-700 px-3 py-1 text-xs font-semibold text-white">En uygun</span>
        ) : null}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Artılar</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
            {pros.slice(0, 4).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Dikkat</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
            {cons.slice(0, 4).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function scoreRoutes(a: Answers) {
  const scores: Record<LuxembourgWorkRouteId, number> = {
    sponsored: 0,
    blueCard: 0,
    other: 0,
  };

  if (a.hasEmployer === "yes") {
    scores.sponsored += 3;
    scores.blueCard += 1;
  } else if (a.hasEmployer === "no") {
    scores.other += 2;
  }

  if (a.hasDegree === "yes") scores.blueCard += 2;
  if (a.hasDegree === "no") scores.sponsored += 1;

  if (a.highSalary === "yes") scores.blueCard += 3;
  if (a.highSalary === "no") scores.sponsored += 1;

  if (a.isReadyDocs === "yes") {
    scores.sponsored += 1;
    scores.blueCard += 1;
  }

  return scores;
}

export function LuxembourgWorkPermitAssessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(DEFAULT_ANSWERS);

  const doneCount = useMemo(() => Object.values(answers).filter(Boolean).length, [answers]);

  const ranked = useMemo(() => {
    const scores = scoreRoutes(answers);
    return (Object.keys(scores) as LuxembourgWorkRouteId[])
      .map((id) => ({ id, score: scores[id] }))
      .sort((x, y) => y.score - x.score);
  }, [answers]);

  const top = ranked[0]?.id ?? "sponsored";

  const questions: ReadonlyArray<{
    id: keyof Answers;
    title: string;
    options: readonly SimpleOption[];
  }> = [
    {
      id: "hasEmployer" as const,
      title: "Lüksemburg’dan işverenin var mı?",
      options: [
        { id: "yes", label: "Evet, iş teklifim/sözleşmem var" },
        { id: "no", label: "Hayır, henüz yok" },
      ],
    },
    {
      id: "hasDegree" as const,
      title: "Diploman var mı? (lisans/üstü)",
      options: [
        { id: "yes", label: "Evet" },
        { id: "no", label: "Hayır" },
      ],
    },
    {
      id: "highSalary" as const,
      title: "Maaşın “yüksek nitelikli” seviyede mi? (Blue Card için gerekebilir)",
      options: [
        { id: "yes", label: "Evet / büyük ihtimalle" },
        { id: "no", label: "Hayır / emin değilim" },
      ],
    },
    {
      id: "isReadyDocs" as const,
      title: "Evrak toplamaya hazır mısın? (pasaport, sözleşme, adli sicil vb.)",
      options: [
        { id: "yes", label: "Evet" },
        { id: "no", label: "Hayır" },
      ],
    },
  ];

  const current = questions[step];
  const isLast = step >= questions.length - 1;
  const canNext = current ? Boolean(answers[current.id]) : false;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-900 dark:text-sky-200">Çok basit test</p>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
          Sonuç “hangi rota sana daha yakın” göstermek içindir. Resmi karar değildir.
        </p>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          İlerleme: <span className="font-semibold">{doneCount}</span> / {questions.length}
        </p>
      </div>

      {current ? (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
          <SimpleOptionGroup
            title={current.title}
            options={current.options}
            value={answers[current.id]}
            onChange={(v) => setAnswers((prev) => ({ ...prev, [current.id]: v }))}
          />

          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900/40"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              Geri
            </button>

            <button
              type="button"
              className="rounded-xl bg-sky-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
              onClick={() => setStep((s) => (isLast ? s : s + 1))}
              disabled={!canNext}
            >
              {isLast ? "Sonuç" : "Devam"}
            </button>
          </div>
        </div>
      ) : null}

      {doneCount === questions.length ? (
        <div className="mt-8">
          <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">Sana en yakın rota</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Bu bir “yönlendirme”. Son sözü resmi kaynaklar ve başvuruyu alan kurum söyler.
          </p>

          <div className="mt-4 grid gap-3">
            {ranked.slice(0, 2).map(({ id }) => {
              const route = LUXEMBOURG_WORK_ROUTES_TR[id];
              return (
                <SimpleRouteCard
                  key={id}
                  title={route.title}
                  subtitle={route.oneLiner}
                  pros={route.whyGood}
                  cons={route.watchOut}
                  isTop={id === top}
                />
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

