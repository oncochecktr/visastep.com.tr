"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  buildAllDocuments,
  defaultBasvuruMerkezi,
  defaultFormValues,
  getDocumentLabel,
  getLetterLangOptions,
  initialUiState,
  isSirketIzin,
  letterFormLang,
  listCountriesForSelect,
  normalizeLetterLang,
  showAileFields,
  showKulturelFields,
  showOgrenciFields,
  meslekShowsCompany,
  showTicariFields,
  type Amac,
  type BelgeTur,
  type GeneratorFormValues,
  type GeneratorUiState,
  type MasrafKarsilayan,
  type MeslekDurumu,
  type OutputLang,
  type UyrukTipi,
} from "@/dilekceler/generator";
import { dilekceCopy } from "@/lib/locales/dilekce";
import type { Locale } from "@/lib/locales/home";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";
import { DilekceDocumentPreview } from "./DilekceDocumentPreview";
import { SirketIzinForm } from "./SirketIzinForm";
import "./dilekce-generator.css";

const fieldClass =
  "mt-1 w-full rounded-md border border-slate-300 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500";

const AMAC_IDS = ["turistik", "ticari", "aile", "kulturel", "ogrenci"] as const;

const YAKINLIK_TR = ["Kardeş", "Ebeveyn", "Çocuk", "Eş", "Arkadaş", "Diğer akraba"] as const;
const YAKINLIK_EN = ["Sibling", "Parent", "Child", "Spouse", "Friend", "Other relative"] as const;

type Props = {
  initialAmac?: Amac;
  initialBelge?: BelgeTur;
  initialDil?: OutputLang;
};

export function DilekceGeneratorClient({ initialAmac, initialBelge, initialDil }: Props) {
  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);

  const [ui, setUi] = useState<GeneratorUiState>(() => initialUiState(initialAmac, initialBelge, initialDil));
  const [values, setValues] = useState<GeneratorFormValues>(defaultFormValues);
  const [copied, setCopied] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const sirketMode = isSirketIzin(ui);
  const formLang = letterFormLang(ui.dil);
  const genG = useMemo(() => dilekceCopy[formLang].generator, [formLang]);
  const sirketG = useMemo(() => dilekceCopy[formLang].sirketIzin, [formLang]);
  const g = sirketMode ? sirketG : genG;
  const countryOptions = useMemo(() => listCountriesForSelect(ui.dil), [ui.dil]);
  const langOptions = useMemo(() => {
    const opts = getLetterLangOptions(values.ulke);
    if (sirketMode) return opts.filter((id) => id === "tr" || id === "en" || id === "both");
    return opts;
  }, [values.ulke, sirketMode]);
  const postLabels = sirketMode ? sirketG.post : genG.post;
  const istanbulPostLabel =
    values.ulke === "Portekiz" && "istanbulFahri" in postLabels
      ? (postLabels as { istanbulFahri: string }).istanbulFahri
      : postLabels.istanbul;

  const documents = useMemo(() => buildAllDocuments(ui, values), [ui, values]);
  const docLabel = useMemo(() => getDocumentLabel(ui, g.docTitles), [ui, g.docTitles]);
  const subtitle = g.subtitles[ui.amac] ?? g.subtitles.turistik;

  const yakinlikOptions = formLang === "en" ? YAKINLIK_EN : YAKINLIK_TR;

  const plainText = useMemo(() => {
    return documents
      .map((doc) => {
        const parts: string[] = [];
        if (doc.letterhead) {
          parts.push(doc.letterhead.company, doc.letterhead.info, "");
        }
        parts.push(
          doc.toLines.join("\n"),
          "",
          doc.date,
          "",
          doc.salutation,
          "",
          ...doc.paragraphs,
          "",
          doc.closing,
          doc.signerName,
        );
        if (doc.signerPosition) parts.push(doc.signerPosition);
        parts.push(...doc.contactLines);
        return parts.filter(Boolean).join("\n");
      })
      .join("\n\n* * *\n\n");
  }, [documents]);

  const setField = useCallback((key: keyof GeneratorFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  const onCountryChange = useCallback((ulke: string) => {
    setValues((prev) => ({
      ...prev,
      ulke,
      basvuruMerkezi: defaultBasvuruMerkezi(ulke),
    }));
    setUi((s) => ({ ...s, dil: normalizeLetterLang(s.dil, ulke) }));
  }, []);

  const printPdf = useCallback(() => {
    window.print();
  }, []);

  const copyText = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }, [plainText]);

  return (
    <div className="dilekce-generator-root flex min-h-[calc(100dvh-3.25rem)] w-full max-w-[100vw] flex-col overflow-x-hidden lg:min-h-[calc(100dvh-3.25rem)] lg:flex-row">
      <aside className="dilekce-gen-sidebar flex w-full shrink-0 flex-col gap-4 overflow-y-auto overflow-x-hidden border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 sm:px-5 sm:py-5 lg:w-[min(380px,36vw)] lg:max-w-[400px] lg:border-b-0 lg:border-r lg:py-5">
        <div>
          <Link href="/dilekce-merkezi" className="text-sm font-medium text-sky-700 hover:underline dark:text-sky-400">
            {g.back}
          </Link>
          <h1 className="mt-2 text-xl font-semibold text-navy-900 dark:text-slate-50">{g.title}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>

        {sirketMode ? (
          <>
            <SirketIzinForm
              ui={ui}
              setUi={setUi}
              values={values}
              setField={setField}
              g={sirketG}
              countryOptions={countryOptions}
              langOptions={langOptions.map((id) => ({
                id,
                label: sirketG.lang[id as keyof typeof sirketG.lang] ?? id,
              }))}
              istanbulPostLabel={istanbulPostLabel}
              onCountryChange={onCountryChange}
            />
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500">{sirketG.disclaimer}</p>
          </>
        ) : (
          <>
        <Section title={genG.sections.amac}>
          <ChipRow
            value={ui.amac}
            options={AMAC_IDS.map((id) => ({ id, label: genG.amac[id] }))}
            onChange={(amac) => setUi((s) => ({ ...s, amac }))}
          />
        </Section>

        <Field label={genG.sections.country}>
          <select
            className={fieldClass}
            value={values.ulke}
            onChange={(e) => onCountryChange(e.target.value)}
          >
            {countryOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>

        <Section title={genG.sections.post}>
          <ChipRow
            value={values.basvuruMerkezi}
            options={([
              { id: "ankara" as const, label: genG.post.ankara },
              { id: "istanbul" as const, label: istanbulPostLabel },
            ])}
            onChange={(basvuruMerkezi) => setField("basvuruMerkezi", basvuruMerkezi)}
          />
        </Section>

        <Section title={genG.sections.lang}>
          <ChipRow
            value={ui.dil}
            options={langOptions.map((id) => ({
              id,
              label: genG.lang[id as keyof typeof genG.lang] ?? id,
            }))}
            onChange={(dil) => setUi((s) => ({ ...s, dil: dil as OutputLang }))}
          />
        </Section>

        <div className="h-px bg-slate-200 dark:bg-slate-800" />

        <Section title={genG.sections.applicant}>
          <Field label={genG.fields.adSoyad}>
            <input className={fieldClass} value={values.adSoyad} onChange={(e) => setField("adSoyad", e.target.value)} />
          </Field>
          <Field label={genG.fields.pasaportNo}>
            <input className={fieldClass} value={values.pasaportNo} onChange={(e) => setField("pasaportNo", e.target.value)} />
          </Field>
          <Field label={genG.fields.telefon}>
            <input className={fieldClass} type="tel" value={values.telefon} onChange={(e) => setField("telefon", e.target.value)} />
          </Field>
          <Field label={genG.fields.eposta}>
            <input className={fieldClass} type="email" value={values.eposta} onChange={(e) => setField("eposta", e.target.value)} />
          </Field>
        </Section>

        <Section title={genG.sections.nationality}>
            <RadioList
              name="uyruk"
              value={values.uyrukTipi}
              options={([
                { id: "tc" as UyrukTipi, label: genG.uyruk.tc },
                { id: "diger" as UyrukTipi, label: genG.uyruk.diger },
              ])}
              onChange={(uyrukTipi) => setField("uyrukTipi", uyrukTipi)}
            />
            {values.uyrukTipi === "diger" ? (
              <Field label={genG.fields.uyrukMetin}>
                <input
                  className={fieldClass}
                  value={values.uyrukMetin}
                  onChange={(e) => setField("uyrukMetin", e.target.value)}
                  placeholder={genG.placeholders.uyrukMetin}
                />
              </Field>
            ) : null}
        </Section>

        {ui.amac !== "ogrenci" ? (
          <Section title={genG.sections.occupation}>
            <RadioList
              name="meslek"
              value={values.meslek}
              options={([
                { id: "calisan" as MeslekDurumu, label: genG.meslek.calisan },
                { id: "sirketSahibi" as MeslekDurumu, label: genG.meslek.sirketSahibi },
                { id: "emekli" as MeslekDurumu, label: genG.meslek.emekli },
                { id: "ogrenci" as MeslekDurumu, label: genG.meslek.ogrenci },
                { id: "issiz" as MeslekDurumu, label: genG.meslek.issiz },
                { id: "evHanimi" as MeslekDurumu, label: genG.meslek.evHanimi },
              ])}
              onChange={(meslek) => setField("meslek", meslek)}
            />
            {meslekShowsCompany(values.meslek) || showTicariFields(ui) ? (
              <>
                <Field label={genG.fields.sirketAdi}>
                  <input className={fieldClass} value={values.sirketAdi} onChange={(e) => setField("sirketAdi", e.target.value)} />
                </Field>
                <Field label={genG.fields.pozisyon}>
                  <input className={fieldClass} value={values.pozisyon} onChange={(e) => setField("pozisyon", e.target.value)} />
                </Field>
              </>
            ) : null}
          </Section>
        ) : null}

        {showTicariFields(ui) ? (
          <Section title={genG.sections.business}>
            <Field label={genG.fields.davetKurum}>
              <input className={fieldClass} value={values.davetKurum} onChange={(e) => setField("davetKurum", e.target.value)} />
            </Field>
            <Field label={genG.fields.toplantiKonusu}>
              <textarea
                className={`${fieldClass} min-h-[64px]`}
                rows={2}
                value={values.toplantiKonusu}
                onChange={(e) => setField("toplantiKonusu", e.target.value)}
              />
            </Field>
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{genG.fields.masrafKarsilayan}</p>
              <RadioList
                name="masrafKarsilayan"
                value={values.masrafKarsilayan}
                options={([
                  { id: "sahsi" as MasrafKarsilayan, label: genG.masrafKarsilayan.sahsi },
                  { id: "sirketim" as MasrafKarsilayan, label: genG.masrafKarsilayan.sirketim },
                  { id: "davetEden" as MasrafKarsilayan, label: genG.masrafKarsilayan.davetEden },
                ])}
                onChange={(masrafKarsilayan) => setField("masrafKarsilayan", masrafKarsilayan)}
              />
            </div>
          </Section>
        ) : null}

        {showAileFields(ui) ? (
          <Section title={genG.sections.family}>
            <Field label={genG.fields.yakinAdi}>
              <input className={fieldClass} value={values.yakinAdi} onChange={(e) => setField("yakinAdi", e.target.value)} />
            </Field>
            <Field label={genG.fields.yakinlik}>
              <select className={fieldClass} value={values.yakinlik} onChange={(e) => setField("yakinlik", e.target.value)}>
                {yakinlikOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={genG.fields.yakinAdres}>
              <input className={fieldClass} value={values.yakinAdres} onChange={(e) => setField("yakinAdres", e.target.value)} />
            </Field>
          </Section>
        ) : null}

        {showKulturelFields(ui) ? (
          <Section title={genG.sections.cultural}>
            <Field label={genG.fields.etkinlikAdi}>
              <textarea
                className={`${fieldClass} min-h-[64px]`}
                rows={2}
                value={values.etkinlikAdi}
                onChange={(e) => setField("etkinlikAdi", e.target.value)}
              />
            </Field>
          </Section>
        ) : null}

        {showOgrenciFields(ui) ? (
          <Section title={genG.sections.student}>
            <Field label={genG.fields.universiteAdi}>
              <input className={fieldClass} value={values.universiteAdi} onChange={(e) => setField("universiteAdi", e.target.value)} />
            </Field>
            <Field label={genG.fields.programAdi}>
              <input className={fieldClass} value={values.programAdi} onChange={(e) => setField("programAdi", e.target.value)} />
            </Field>
            <Field label={genG.fields.kabulTarihi}>
              <input type="date" className={fieldClass} value={values.kabulTarihi} onChange={(e) => setField("kabulTarihi", e.target.value)} />
            </Field>
            <Field label={genG.fields.programBaslangic}>
              <input type="date" className={fieldClass} value={values.programBaslangic} onChange={(e) => setField("programBaslangic", e.target.value)} />
            </Field>
          </Section>
        ) : null}

        <Section title={genG.sections.travel}>
          <Field label={genG.fields.seyahatBaslangic}>
            <input type="date" className={fieldClass} value={values.seyahatBaslangic} onChange={(e) => setField("seyahatBaslangic", e.target.value)} />
          </Field>
          <Field label={genG.fields.seyahatBitis}>
            <input type="date" className={fieldClass} value={values.seyahatBitis} onChange={(e) => setField("seyahatBitis", e.target.value)} />
          </Field>
        </Section>

        <Field label={genG.fields.ekNot}>
          <textarea
            className={`${fieldClass} min-h-[72px]`}
            rows={2}
            value={values.ekNot}
            onChange={(e) => setField("ekNot", e.target.value)}
            placeholder={genG.placeholders.ekNot}
          />
        </Field>
        <Field label={genG.fields.mektupTarihi}>
          <input type="date" className={fieldClass} value={values.mektupTarihi} onChange={(e) => setField("mektupTarihi", e.target.value)} />
        </Field>

        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500">{genG.disclaimer}</p>
          </>
        )}
      </aside>

      <div className="dilekce-gen-preview-wrap flex min-h-[360px] min-w-0 flex-1 flex-col bg-slate-100/90 dark:bg-slate-900/60">
        <div className="dilekce-gen-toolbar flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3 dark:border-slate-800 dark:bg-slate-950/95">
          <p className="min-w-0 flex-1 text-sm font-medium text-slate-600 dark:text-slate-400">
            <span className="text-slate-400">{g.previewLabel}: </span>
            <span className="line-clamp-2 sm:line-clamp-1">{docLabel}</span>
          </p>
          <div className="dilekce-gen-mobile-bar flex flex-wrap gap-2">
            <button
              type="button"
              onClick={printPdf}
              className="rounded-md bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              {g.printPdf}
            </button>
            <button
              type="button"
              onClick={copyText}
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium dark:border-slate-600 dark:bg-slate-900"
            >
              {copied ? g.copied : g.copyText}
            </button>
          </div>
        </div>

        <div ref={previewRef} className="dilekce-gen-doc min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-2 sm:p-4 lg:p-5">
          <div className="mx-auto w-full max-w-[210mm] rounded-lg border border-slate-200/90 bg-white shadow-md shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-950">
            <div className="min-h-[min(600px,70vh)] px-6 py-8 sm:px-8 sm:py-10">
              <DilekceDocumentPreview
                documents={documents}
                emptyMessage={g.previewEmpty}
                ownLetterheadHint={sirketMode ? sirketG.antetliKagit.previewPlaceholder : undefined}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</p>
      <div className="mt-2 space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
      {children}
    </label>
  );
}

function ChipRow<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={
            value === opt.id
              ? "rounded-full bg-sky-700 px-3 py-1.5 text-xs font-semibold text-white dark:bg-sky-600"
              : "rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-sky-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300"
          }
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function RadioList<T extends string>({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <label
          key={opt.id}
          className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm transition ${
            value === opt.id
              ? "border-sky-500 bg-sky-50 dark:border-sky-600 dark:bg-sky-950/40"
              : "border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900"
          }`}
        >
          <input
            type="radio"
            name={name}
            checked={value === opt.id}
            onChange={() => onChange(opt.id)}
            className="accent-sky-700"
          />
          {opt.label}
        </label>
      ))}
    </div>
  );
}
