"use client";

import { useMemo, useState } from "react";
import { SPAIN_WORK_ROUTES_TR, type SpainWorkRouteId } from "@/lib/visa-data/work-permit/spain/routes";
import { SPAIN_WORK_PERMIT_OFFICIAL_SOURCES } from "@/lib/visa-data/work-permit/spain/official-sources";

type AnswerState = {
  inSpain: "no" | "yesLegal" | "yesUnknown";
  hasOfferSpain: "yes" | "no" | "notSure";
  profile: "specialist" | "blueCollar" | "seasonal" | "remote";
  hasDegreeOrStrongExp: "yes" | "no" | "notSure";
  salaryLevel: "high" | "normal" | "notSure";
  hasRemoteIncomeProof: "yes" | "no" | "notSure";
};

const defaultAnswers: AnswerState = {
  inSpain: "no",
  hasOfferSpain: "notSure",
  profile: "specialist",
  hasDegreeOrStrongExp: "notSure",
  salaryLevel: "notSure",
  hasRemoteIncomeProof: "notSure",
};

type RouteScore = { id: SpainWorkRouteId; score: number; notes: string[]; blocked?: string };

function computeRoutes(a: AnswerState): RouteScore[] {
  const base: Record<SpainWorkRouteId, RouteScore> = {
    hq: { id: "hq", score: 0, notes: [] },
    blueCard: { id: "blueCard", score: 0, notes: [] },
    standard: { id: "standard", score: 0, notes: [] },
    seasonal: { id: "seasonal", score: 0, notes: [] },
    nomad: { id: "nomad", score: 0, notes: [] },
    arraigo: { id: "arraigo", score: 0, notes: [] },
  };

  // 1) Location gating for Arraigo
  if (a.inSpain === "no") {
    base.arraigo.blocked = "Arraigo genelde İspanya içinden ve ülkede bulunma şartıyla olur.";
    base.arraigo.score = -999;
  } else {
    base.arraigo.score += 40;
    base.arraigo.notes.push("İspanya’dasın: Arraigo konuşulabilir.");
  }

  // 2) Offer / sponsor signal
  if (a.hasOfferSpain === "yes") {
    base.hq.score += 25;
    base.blueCard.score += 25;
    base.standard.score += 30;
    base.seasonal.score += 25;
    base.hq.notes.push("İspanya’dan iş teklifi var: sponsorlu yollar güçlenir.");
  } else if (a.hasOfferSpain === "no") {
    base.hq.score -= 15;
    base.blueCard.score -= 15;
    base.standard.score -= 25;
    base.seasonal.score -= 25;
    base.nomad.score += 20;
    base.nomad.notes.push("İş teklifi yok: Digital Nomad daha mantıklı olabilir.");
  } else {
    base.standard.notes.push("İş teklifi net değil: önce bunu netleştirmen gerekebilir.");
    base.nomad.notes.push("Remote gelir varsa sponsor gerekmeyebilir.");
  }

  // 3) Profile preference (super simple)
  switch (a.profile) {
    case "specialist":
      base.hq.score += 25;
      base.blueCard.score += 20;
      base.standard.score += 5;
      base.hq.notes.push("Uzman profil: HQ / Blue Card öne çıkar.");
      break;
    case "blueCollar":
      base.standard.score += 25;
      base.seasonal.score += 10;
      base.hq.score -= 10;
      base.blueCard.score -= 10;
      base.standard.notes.push("Mavi yaka profil: standart sponsorlu daha gerçekçi olabilir.");
      break;
    case "seasonal":
      base.seasonal.score += 35;
      base.standard.score += 10;
      base.seasonal.notes.push("Sezonluk hedef: Seasonal rota öne çıkar.");
      break;
    case "remote":
      base.nomad.score += 40;
      base.hq.score += 5;
      base.nomad.notes.push("Remote hedef: Digital Nomad rota öne çıkar.");
      break;
  }

  // 4) Qualifications
  if (a.hasDegreeOrStrongExp === "yes") {
    base.hq.score += 20;
    base.blueCard.score += 20;
    base.hq.notes.push("Diploma/deneyim güçlü: HQ/Blue Card için iyi sinyal.");
  } else if (a.hasDegreeOrStrongExp === "no") {
    base.hq.score -= 15;
    base.blueCard.score -= 25;
    base.standard.score += 5;
    base.seasonal.score += 5;
  }

  // 5) Salary level → Blue Card boost
  if (a.salaryLevel === "high") {
    base.blueCard.score += 35;
    base.blueCard.notes.push("Yüksek maaş sinyali: Blue Card ihtimali artar.");
  } else if (a.salaryLevel === "normal") {
    base.blueCard.score -= 5;
  }

  // 6) Remote income proof → Nomad gating-ish
  if (a.hasRemoteIncomeProof === "yes") {
    base.nomad.score += 30;
    base.nomad.notes.push("Gelir kanıtın var: Nomad için güçlü sinyal.");
  } else if (a.hasRemoteIncomeProof === "no") {
    base.nomad.score -= 30;
    base.nomad.notes.push("Gelir kanıtı yoksa Nomad zayıflar.");
  }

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

function RouteCard({
  id,
  badge,
  extraNote,
}: {
  id: SpainWorkRouteId;
  badge: string;
  extraNote?: string;
}) {
  const r = SPAIN_WORK_ROUTES_TR[id];
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-navy-900 dark:text-slate-50">{r.title}</h3>
        <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-violet-900 dark:bg-violet-950/50 dark:text-violet-200">
          {badge}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{r.oneLiner}</p>
      {extraNote ? <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{extraNote}</p> : null}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Kimler?</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200">
            {r.who.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Çekirdek belgeler</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200">
            {r.core.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/30">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Nereden başvuru?</p>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{r.whereApply}</p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 dark:border-emerald-900/40 dark:bg-emerald-950/10">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-200">Güçlü tarafı</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200">
            {r.whyGood.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-amber-100 bg-amber-50/70 px-4 py-3 dark:border-amber-900/40 dark:bg-amber-950/10">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-900 dark:text-amber-200">Dikkat</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200">
            {r.watchOut.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function SpainWorkPermitAssessment() {
  const [answers, setAnswers] = useState<AnswerState>(defaultAnswers);

  const ranking = useMemo(() => computeRoutes(answers), [answers]);
  const top = ranking[0];
  const alt1 = ranking[1];
  const alt2 = ranking[2];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-violet-200/90 bg-violet-50/60 p-5 dark:border-violet-900/40 dark:bg-violet-950/15">
        <p className="text-xs font-semibold uppercase tracking-wide text-violet-900 dark:text-violet-200">Çok basit test</p>
        <h2 className="mt-2 text-lg font-semibold text-navy-900 dark:text-slate-50">
          1 dakikada “hangi yol sana daha yakın?” bulalım
        </h2>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
          Burada amaç “İspanya kolay mı?” demek değil. Amaç: <span className="font-semibold">profiline uygun yolu</span>{" "}
          seçmek.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <OptionGroup
            label="Şu an İspanya’da mısın?"
            value={answers.inSpain}
            onChange={(v) => setAnswers((p) => ({ ...p, inSpain: v }))}
            options={[
              { id: "no", title: "Hayır", hint: "Türkiye’den başlayacağım." },
              { id: "yesLegal", title: "Evet (legal statüm var)", hint: "Örn. öğrenci, oturum, geçerli vize." },
              { id: "yesUnknown", title: "Evet ama emin değilim", hint: "Bu bilgi özellikle Arraigo için kritik." },
            ]}
          />

          <OptionGroup
            label="İspanya’dan iş teklifi / sözleşme var mı?"
            value={answers.hasOfferSpain}
            onChange={(v) => setAnswers((p) => ({ ...p, hasOfferSpain: v }))}
            options={[
              { id: "yes", title: "Evet var", hint: "Sponsorlu rotalar güçlenir." },
              { id: "no", title: "Hayır yok", hint: "Remote (Nomad) gibi rotalar öne çıkabilir." },
              { id: "notSure", title: "Bilmiyorum / net değil", hint: "İşverenle netleştirmen gerekebilir." },
            ]}
          />

          <OptionGroup
            label="Sen hangisine daha yakınsın?"
            value={answers.profile}
            onChange={(v) => setAnswers((p) => ({ ...p, profile: v }))}
            options={[
              { id: "specialist", title: "Uzman / yüksek nitelik", hint: "Mühendis, IT, teknik uzman, yönetici…" },
              { id: "blueCollar", title: "Mavi yaka", hint: "Depo, lojistik, fabrika, restoran, otel…" },
              { id: "seasonal", title: "Sezonluk iş", hint: "Tarım, hasat, turizm sezonu…" },
              { id: "remote", title: "Remote çalışıyorum", hint: "İspanya’da yaşayıp dışarıya çalışmak istiyorum." },
            ]}
          />

          <OptionGroup
            label="Diploma veya güçlü deneyim var mı?"
            value={answers.hasDegreeOrStrongExp}
            onChange={(v) => setAnswers((p) => ({ ...p, hasDegreeOrStrongExp: v }))}
            options={[
              { id: "yes", title: "Evet", hint: "HQ / Blue Card için iyi sinyal." },
              { id: "no", title: "Hayır", hint: "Standart / seasonal daha olası olabilir." },
              { id: "notSure", title: "Bilmiyorum", hint: "Deneyim belgelendirilebiliyorsa ‘evet’e yaklaşır." },
            ]}
          />

          <OptionGroup
            label="Maaş seviyesi nasıl?"
            value={answers.salaryLevel}
            onChange={(v) => setAnswers((p) => ({ ...p, salaryLevel: v }))}
            options={[
              { id: "high", title: "Yüksek (Blue Card gibi)", hint: "2026’da ~€45k+ gibi konuşuluyor (yakında resmileştirilecek)." },
              { id: "normal", title: "Normal", hint: "Standart/HQ daha olası olabilir." },
              { id: "notSure", title: "Bilmiyorum", hint: "Sözleşmede netleşince karar değişebilir." },
            ]}
          />

          <OptionGroup
            label="Remote gelir kanıtın var mı?"
            value={answers.hasRemoteIncomeProof}
            onChange={(v) => setAnswers((p) => ({ ...p, hasRemoteIncomeProof: v }))}
            options={[
              { id: "yes", title: "Evet", hint: "Nomad için güçlü sinyal." },
              { id: "no", title: "Hayır", hint: "Nomad zayıflar." },
              { id: "notSure", title: "Bilmiyorum", hint: "Banka dökümleri / sözleşme / fatura ile netleşir." },
            ]}
          />
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Sonuç (öneri)
            </p>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
              Bu bir “resmi karar” değil. Sana en yakın yolu bulmak için hızlı bir filtre.
            </p>
            {top ? (
              <div className="mt-4 space-y-2">
                {top.blocked ? (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/15 dark:text-amber-200">
                    {top.blocked}
                  </div>
                ) : null}
                <RouteCard id={top.id} badge="En uygun" />
              </div>
            ) : null}
          </div>

          <div className="grid gap-6">
            {alt1 ? <RouteCard id={alt1.id} badge="Alternatif" /> : null}
            {alt2 ? <RouteCard id={alt2.id} badge="Alternatif" /> : null}
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950/10">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Resmi kaynaklar
            </p>
            <ul className="mt-3 flex flex-col gap-1 text-sm">
              {SPAIN_WORK_PERMIT_OFFICIAL_SOURCES.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sky-700 underline dark:text-sky-400">
                    {s.label_tr}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/30">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Not</p>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
              “Arraigo” dışarıdan sıfırdan başvuru gibi düşünülmez. Genelde İspanya’da bulunma geçmişi ister.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

