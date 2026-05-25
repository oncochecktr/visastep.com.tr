"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { ResultDisclaimer } from "@/app/components/assessment/AssessmentDisclaimers";
import { assessmentCopy } from "@/lib/locales/assessment";
import type { Locale } from "@/lib/locales/home";
import type {
  AktifVize,
  Amac,
  AssessmentEngineResult,
  AssessmentFormData,
  AssessmentSeverity,
  Bakiye,
  Gelir,
  GelirDuzen,
  Hedef,
  Istihdam,
  Masraf,
  Medeni,
  Ret,
  RetSebep,
  Sure,
  Yas,
  Yurtdisi,
} from "@/lib/visa-assessment/form-types";
import { runAssessment } from "@/lib/visa-assessment/engine";
import { buildAssessmentWhatsAppMessage } from "@/lib/visa-assessment/format-whatsapp";
import { whatsappHref } from "@/lib/whatsapp";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

type FormData = AssessmentFormData;
type AnalysisResult = AssessmentEngineResult;

// ─── COMPONENT ────────────────────────────────────────────────────────────────

const INITIAL: FormData = {
  istihdam: "calisan", bag: ["mulk", "aile"], medeni: "bekar", yas: "26-35",
  gelir: "30000", bakiye: "150000", gelirDuzen: "duzenli", masraf: "kendim",
  yurtdisi: "schengen", ret: "yok", retSebep: "bilinmiyor", aktif: "yok",
  hedef: "almanya", amac: "turistik", sure: "orta", belge: ["otel", "ucak"],
};

// Chip bileşeni
function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs border transition-all whitespace-nowrap ${
        active
          ? "bg-blue-600 text-white border-blue-600"
          : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-400"
      }`}
    >
      {label}
    </button>
  );
}

// Tek seçimli chip grubu
function ChipSingle<T extends string>({
  options, value, onChange,
}: { options: { v: T; l: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <Chip key={o.v} label={o.l} active={value === o.v} onClick={() => onChange(o.v)} />
      ))}
    </div>
  );
}

// Çoklu seçimli chip grubu
function ChipMulti({ options, value, onChange }: {
  options: { v: string; l: string }[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const active = value.includes(o.v);
        return (
          <Chip
            key={o.v} label={o.l} active={active}
            onClick={() => onChange(active ? value.filter((x) => x !== o.v) : [...value, o.v])}
          />
        );
      })}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
      {children}
    </div>
  );
}

function Sec({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-1.5 mt-3 first:mt-0">{children}</p>;
}

function Select({ id, value, onChange, options }: {
  id: string; value: string;
  onChange: (v: string) => void;
  options: { v: string; l: string }[];
}) {
  return (
    <select
      id={id} value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:border-blue-500"
    >
      {options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  );
}

// ─── ANA COMPONENT ────────────────────────────────────────────────────────────

export function RiskAnaliz() {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => assessmentCopy[locale], [locale]);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(INITIAL);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  function set<K extends keyof FormData>(key: K, val: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function analyze() {
    setResult(runAssessment(form));
  }

  function reset() {
    setResult(null);
    setStep(1);
    setForm(INITIAL);
  }

  // ProgressBar
  const Progress = () => (
    <div className="flex gap-1 mb-5">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className={`flex-1 h-0.5 rounded-full transition-all ${
          i < step ? "bg-sky-600" : i === step ? "bg-sky-300" : "bg-slate-200 dark:bg-slate-700"
        }`} />
      ))}
    </div>
  );

  // ─── SONUÇ ────────────────────────────────────────────────────────────────
  if (result) {
    const SEV_COLOR: Record<AnalysisResult["sev"], string> = {
      GÜÇLÜ: "text-emerald-600", MAKUL: "text-amber-600",
      RİSKLİ: "text-orange-500", KRİTİK: "text-red-600",
    };
    const FILL_COLOR: Record<AnalysisResult["sev"], string> = {
      GÜÇLÜ: "bg-emerald-500", MAKUL: "bg-amber-500",
      RİSKLİ: "bg-orange-500", KRİTİK: "bg-red-600",
    };
    const BADGE_BG: Record<AssessmentSeverity, string> = {
      GÜÇLÜ: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
      MAKUL: "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
      RİSKLİ: "bg-orange-100 text-orange-800 dark:bg-orange-950/50 dark:text-orange-300",
      KRİTİK: "bg-red-100 text-red-800 dark:bg-red-950/50 dark:text-red-300",
    };
    const r = t.result;
    const bandLabel = r.bands[result.sev];

    const ListCard = ({ title, items, titleCls }: { title: string; items: string[]; titleCls: string }) => (
      <div className="bg-white border border-gray-100 rounded-xl p-4">
        <p className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${titleCls}`}>{title}</p>
        {items.length ? items.map((x, i) => (
          <p key={i} className="text-xs text-gray-700 py-1 border-b border-gray-50 last:border-0 leading-snug">
            <span className="text-gray-400">→ </span>{x}
          </p>
        )) : <p className="text-xs text-gray-400">—</p>}
      </div>
    );

    return (
      <div className="max-w-2xl mx-auto py-4">
        {/* Meter */}
        <div className="text-center mb-5">
          <p className={`text-5xl font-medium ${SEV_COLOR[result.sev]}`}>{result.score}</p>
          <p className={`text-sm font-medium mt-1 ${SEV_COLOR[result.sev]}`}>{result.sev}</p>
          <div className="h-2 bg-gray-100 rounded-full my-3 overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-1000 ${FILL_COLOR[result.sev]}`}
              style={{ width: `${result.score}%` }} />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{r.scoreHint}</p>
        </div>

        {/* Badge */}
        <div className="text-center mb-4">
          <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-medium ${BADGE_BG[result.sev]}`}>
            {bandLabel}
          </span>
        </div>

        <ResultDisclaimer />

        {/* Özet */}
        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-3 text-sm text-gray-700 leading-relaxed">
          {result.ozet}
        </div>

        {/* Güçlü / Risk Grid */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <ListCard title={r.sections.guclu} items={result.guclu} titleCls="text-emerald-600" />
          <ListCard title={r.sections.risk} items={result.risk} titleCls="text-red-600" />
        </div>

        {/* Kritik Eksikler */}
        {result.eksik.length > 0 && (
          <ListCard title={r.sections.eksik} items={result.eksik} titleCls="text-amber-600" />
        )}

        {/* Ret Analizi */}
        {result.retAnaliz && (
          <div className="bg-white border border-gray-100 rounded-xl p-4 mt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-red-600 mb-2">{r.sections.ret}</p>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">{result.retAnaliz}</p>
            {result.retiKir.length > 0 && (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 mb-2">{r.sections.retiKir}</p>
                {result.retiKir.map((x, i) => (
                  <p key={i} className="text-xs text-gray-700 py-1 border-b border-gray-50 last:border-0 leading-snug">
                    <span className="text-gray-400">→ </span>{x}
                  </p>
                ))}
              </>
            )}
          </div>
        )}

        {/* Todo */}
        {result.todo.length > 0 && (
          <div className="bg-white border border-gray-100 rounded-xl p-4 mt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 mb-2">{r.sections.todo}</p>
            {result.todo.map((x, i) => (
              <p key={i} className="text-xs text-gray-700 py-1 border-b border-gray-50 last:border-0 leading-snug">
                <span className="text-gray-400 mr-1">{i + 1}.</span>{x}
              </p>
            ))}
          </div>
        )}

        {/* Senaryo */}
        {result.senaryo && (
          <div className="bg-white border border-gray-100 rounded-xl p-4 mt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 mb-2">{r.sections.senaryo}</p>
            <p className="text-xs text-gray-700 leading-relaxed">{result.senaryo}</p>
          </div>
        )}

        {/* WhatsApp — analiz → hizmet köprüsü */}
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
          <p className="mb-1 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            {t.resultWhatsapp.title}
          </p>
          <p className="mb-3 text-xs leading-relaxed text-emerald-700 dark:text-emerald-400/90">
            {t.resultWhatsapp.body}
          </p>
          <a
            href={whatsappHref(buildAssessmentWhatsAppMessage(form, result))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
          >
            {t.resultWhatsapp.cta} →
          </a>
        </div>

        {/* Reset */}
        <div className="text-center mt-5">
          <button onClick={reset}
            className="px-5 py-2 text-sm border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition">
            {r.newAnalysis}
          </button>
        </div>
      </div>
    );
  }

  // ─── FORM ─────────────────────────────────────────────────────────────────
  const card = "bg-white border border-gray-100 rounded-xl p-4";
  const btnNext = "px-5 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition";
  const btnBack = "px-5 py-2 text-sm border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition";

  return (
    <div className="max-w-2xl mx-auto py-4">
      <Progress />

      {/* ADIM 1 */}
      {step === 1 && (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Adım 1 / 4 — Temel Profil</p>
          <div className={card}>
            <Sec>İstihdam Durumu</Sec>
            <ChipSingle<Istihdam>
              options={[
                { v: "calisan", l: "Çalışan (maaşlı)" }, { v: "serbest", l: "Serbest Meslek" },
                { v: "ogrenci", l: "Öğrenci" }, { v: "emekli", l: "Emekli" }, { v: "issiz", l: "İşsiz" },
              ]}
              value={form.istihdam} onChange={(v) => set("istihdam", v)}
            />
            <div className="grid grid-cols-2 gap-3 mt-3">
              <Field label="Medeni Durum">
                <Select id="medeni" value={form.medeni} onChange={(v) => set("medeni", v as Medeni)}
                  options={[{ v: "bekar", l: "Bekar" }, { v: "evli", l: "Evli" },
                    { v: "evli_cocuklu", l: "Evli + Çocuklu" }, { v: "bosanmis", l: "Boşanmış" }]} />
              </Field>
              <Field label="Yaş Aralığı">
                <Select id="yas" value={form.yas} onChange={(v) => set("yas", v as Yas)}
                  options={[{ v: "18-25", l: "18–25" }, { v: "26-35", l: "26–35" },
                    { v: "36-45", l: "36–45" }, { v: "46-55", l: "46–55" }, { v: "55+", l: "55+" }]} />
              </Field>
            </div>
            <Sec>Türkiye Bağları</Sec>
            <ChipMulti
              options={[{ v: "mulk", l: "Mülk Sahibi" }, { v: "aile", l: "Eş / Çocuk" },
                { v: "isyeri", l: "İşyeri / Şirket" }, { v: "hicbiri", l: "Hiçbiri" }]}
              value={form.bag} onChange={(v) => set("bag", v)}
            />
          </div>
          <div className="flex justify-end mt-3">
            <button className={btnNext} onClick={() => setStep(2)}>Devam →</button>
          </div>
        </>
      )}

      {/* ADIM 2 */}
      {step === 2 && (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Adım 2 / 4 — Mali Durum</p>
          <div className={card}>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Aylık Net Gelir">
                <Select id="gelir" value={form.gelir} onChange={(v) => set("gelir", v as Gelir)}
                  options={[{ v: "0", l: "Gelir Yok" }, { v: "15000", l: "15.000–30.000 TL" },
                    { v: "30000", l: "30.000–60.000 TL" }, { v: "60000", l: "60.000–100.000 TL" },
                    { v: "100000", l: "100.000 TL+" }]} />
              </Field>
              <Field label="Ortalama Banka Bakiyesi">
                <Select id="bakiye" value={form.bakiye} onChange={(v) => set("bakiye", v as Bakiye)}
                  options={[{ v: "0", l: "10.000 TL altı" }, { v: "50000", l: "10.000–50.000 TL" },
                    { v: "150000", l: "50.000–150.000 TL" }, { v: "300000", l: "150.000–300.000 TL" },
                    { v: "500000", l: "300.000 TL+" }]} />
              </Field>
            </div>
            <Sec>Gelir Akış Düzeni</Sec>
            <ChipSingle<GelirDuzen>
              options={[{ v: "duzenli", l: "Düzenli maaş" }, { v: "duzensiz", l: "Farklı kaynaklardan" },
                { v: "elden", l: "Kısmen elden" }, { v: "sezonluk", l: "Düzensiz / Sezonluk" }]}
              value={form.gelirDuzen} onChange={(v) => set("gelirDuzen", v)}
            />
            <Sec>Seyahat Masrafı</Sec>
            <ChipSingle<Masraf>
              options={[{ v: "kendim", l: "Kendim" }, { v: "sponsor", l: "Sponsor / Davet eden" },
                { v: "isveren", l: "İşveren" }]}
              value={form.masraf} onChange={(v) => set("masraf", v)}
            />
          </div>
          <div className="flex justify-between mt-3">
            <button className={btnBack} onClick={() => setStep(1)}>← Geri</button>
            <button className={btnNext} onClick={() => setStep(3)}>Devam →</button>
          </div>
        </>
      )}

      {/* ADIM 3 */}
      {step === 3 && (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Adım 3 / 4 — Vize Geçmişi</p>
          <div className={card}>
            <Sec>Seyahat Geçmişi</Sec>
            <ChipSingle<Yurtdisi>
              options={[{ v: "schengen", l: "Schengen aldım" }, { v: "baska", l: "Başka ülke vizesi" },
                { v: "ilk", l: "İlk başvurum" }]}
              value={form.yurtdisi} onChange={(v) => set("yurtdisi", v)}
            />
            <Sec>Ret Geçmişi</Sec>
            <ChipSingle<Ret>
              options={[{ v: "yok", l: "Hiç ret almadım" }, { v: "bir", l: "1 kez ret" },
                { v: "iki", l: "2 kez ret" }, { v: "uc", l: "3+ kez ret" }]}
              value={form.ret} onChange={(v) => set("ret", v)}
            />
            {form.ret !== "yok" && (
              <>
                <Sec>Ret Sebebi</Sec>
                <ChipSingle<RetSebep>
                  options={[{ v: "bilinmiyor", l: "Bilmiyorum" }, { v: "mali", l: "Mali yetersizlik" },
                    { v: "bag", l: "Dönüş bağı zayıf" }, { v: "evrak", l: "Evrak eksikliği" },
                    { v: "tutarsiz", l: "Form tutarsızlığı" }, { v: "mulakat", l: "Mülakat başarısız" }]}
                  value={form.retSebep} onChange={(v) => set("retSebep", v)}
                />
              </>
            )}
            <Sec>Aktif Geçerli Vize</Sec>
            <ChipSingle<AktifVize>
              options={[{ v: "yok", l: "Yok" }, { v: "schengen", l: "Geçerli Schengen" },
                { v: "abd", l: "Geçerli ABD" }, { v: "uk", l: "Geçerli UK" }]}
              value={form.aktif} onChange={(v) => set("aktif", v)}
            />
          </div>
          <div className="flex justify-between mt-3">
            <button className={btnBack} onClick={() => setStep(2)}>← Geri</button>
            <button className={btnNext} onClick={() => setStep(4)}>Devam →</button>
          </div>
        </>
      )}

      {/* ADIM 4 */}
      {step === 4 && (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Adım 4 / 4 — Başvuru Detayı</p>
          <div className={card}>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Hedef Ülke / Vize">
                <Select id="hedef" value={form.hedef} onChange={(v) => set("hedef", v as Hedef)}
                  options={[{ v: "schengen_genel", l: "Schengen (genel)" }, { v: "almanya", l: "Almanya" },
                    { v: "fransa", l: "Fransa" }, { v: "italya", l: "İtalya" }, { v: "hollanda", l: "Hollanda" },
                    { v: "abd", l: "ABD (B1/B2)" }, { v: "abd_f1", l: "ABD (F1 Öğrenci)" },
                    { v: "ingiltere", l: "İngiltere" }, { v: "kanada", l: "Kanada" }]} />
              </Field>
              <Field label="Başvuru Amacı">
                <Select id="amac" value={form.amac} onChange={(v) => set("amac", v as Amac)}
                  options={[{ v: "turistik", l: "Turistik" }, { v: "ticari", l: "İş / Ticari" },
                    { v: "aile", l: "Aile Ziyareti" }, { v: "ogrenci", l: "Öğrenci" }, { v: "kulturel", l: "Kültürel" }]} />
              </Field>
            </div>
            <Field label="Seyahat Süresi">
              <Select id="sure" value={form.sure} onChange={(v) => set("sure", v as Sure)}
                options={[{ v: "kisa", l: "1–7 gün" }, { v: "orta", l: "8–14 gün" },
                  { v: "uzun", l: "15–30 gün" }, { v: "cok_uzun", l: "30+ gün" }]} />
            </Field>
            <Sec>Hazır Belgeler</Sec>
            <ChipMulti
              options={[{ v: "otel", l: "Otel rezervasyonu" }, { v: "ucak", l: "Uçak rezervasyonu" },
                { v: "sigorta", l: "Seyahat sigortası" }, { v: "davet", l: "Davet mektubu" },
                { v: "ekstre", l: "Banka ekstresi (3 ay+)" }, { v: "isveren_yazisi", l: "İşveren yazısı" },
                { v: "nufus", l: "Nüfus kayıt örneği" }]}
              value={form.belge} onChange={(v) => set("belge", v)}
            />
          </div>
          <div className="flex justify-between mt-3">
            <button className={btnBack} onClick={() => setStep(3)}>← Geri</button>
            <button className={btnNext} onClick={analyze}>Analiz Et →</button>
          </div>
        </>
      )}
    </div>
  );
}
