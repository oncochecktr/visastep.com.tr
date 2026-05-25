"use client";

import type { ReactNode } from "react";
import type { Amac, GeneratorFormValues, GeneratorUiState, SirketMasrafKarsilayan } from "@/dilekceler/generator";
import type { DilekcePageCopy } from "@/lib/locales/dilekce";

const fieldClass =
  "mt-1 w-full rounded-md border border-slate-300 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500";

const AMAC_IDS = ["turistik", "ticari", "aile", "kulturel", "ogrenci"] as const;

type SirketCopy = DilekcePageCopy["sirketIzin"];

type Props = {
  ui: GeneratorUiState;
  setUi: React.Dispatch<React.SetStateAction<GeneratorUiState>>;
  values: GeneratorFormValues;
  setField: (key: keyof GeneratorFormValues, value: string) => void;
  g: SirketCopy;
  countryOptions: { value: string; label: string }[];
  langOptions: { id: string; label: string }[];
  istanbulPostLabel: string;
  onCountryChange: (ulke: string) => void;
};

export function SirketIzinForm({
  ui,
  setUi,
  values,
  setField,
  g,
  countryOptions,
  langOptions,
  istanbulPostLabel,
  onCountryChange,
}: Props) {
  return (
    <>
      <Section title={g.sections.amac}>
        <ChipRow
          value={ui.amac}
          options={AMAC_IDS.map((id) => ({ id, label: g.amac[id] }))}
          onChange={(amac) => setUi((s) => ({ ...s, amac }))}
        />
      </Section>

      <Field label={g.sections.country}>
        <select className={fieldClass} value={values.ulke} onChange={(e) => onCountryChange(e.target.value)}>
          {countryOptions.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </Field>

      <Section title={g.sections.post}>
        <ChipRow
          value={values.basvuruMerkezi}
          options={[
            { id: "ankara" as const, label: g.post.ankara },
            { id: "istanbul" as const, label: istanbulPostLabel },
          ]}
          onChange={(id) => setField("basvuruMerkezi", id)}
        />
      </Section>

      <Section title={g.sections.lang}>
        <ChipRow
          value={ui.dil}
          options={langOptions}
          onChange={(dil) => setUi((s) => ({ ...s, dil: dil as GeneratorUiState["dil"] }))}
        />
      </Section>

      <div className="h-px bg-slate-200 dark:bg-slate-800" />

      <Section title={g.sections.company}>
        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-700 dark:bg-slate-900/50">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{g.fields.antetSecimi}</p>
          <RadioList
            name="sirketAntetliKagit"
            value={values.sirketAntetliKagit}
            options={[
              { id: "evet" as const, label: g.antetliKagit.evet },
              { id: "hayir" as const, label: g.antetliKagit.hayir },
            ]}
            onChange={(id) => setField("sirketAntetliKagit", id)}
          />
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{g.antetliKagit.hint}</p>
        </div>
        <Field label={g.fields.sirketAdi}>
          <input className={fieldClass} value={values.sirketAdi} onChange={(e) => setField("sirketAdi", e.target.value)} />
        </Field>
        <Field label={g.fields.sirketAdres}>
          <input className={fieldClass} value={values.sirketAdres} onChange={(e) => setField("sirketAdres", e.target.value)} />
        </Field>
        <Field label={g.fields.sirketTel}>
          <input className={fieldClass} value={values.sirketTel} onChange={(e) => setField("sirketTel", e.target.value)} />
        </Field>
        <Field label={g.fields.yetkiliAdi}>
          <input className={fieldClass} value={values.yetkiliAdi} onChange={(e) => setField("yetkiliAdi", e.target.value)} />
        </Field>
        <Field label={g.fields.yetkiliPozisyon}>
          <input className={fieldClass} value={values.yetkiliPozisyon} onChange={(e) => setField("yetkiliPozisyon", e.target.value)} />
        </Field>
      </Section>

      <Section title={g.sections.employee}>
        <Field label={g.fields.calisanAdi}>
          <input className={fieldClass} value={values.adSoyad} onChange={(e) => setField("adSoyad", e.target.value)} />
        </Field>
        <Field label={g.fields.pozisyon}>
          <input className={fieldClass} value={values.pozisyon} onChange={(e) => setField("pozisyon", e.target.value)} />
        </Field>
        <Field label={g.fields.calismaBaslangic}>
          <input
            type="date"
            className={fieldClass}
            value={values.calismaBaslangic}
            onChange={(e) => setField("calismaBaslangic", e.target.value)}
          />
        </Field>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={values.maasBelirt === "evet"}
            onChange={(e) => setField("maasBelirt", e.target.checked ? "evet" : "hayir")}
            className="accent-sky-700"
          />
          <span className="text-slate-700 dark:text-slate-300">{g.fields.maasBelirt}</span>
        </label>
        {values.maasBelirt === "evet" ? (
          <Field label={g.fields.maasTutar}>
            <input
              className={fieldClass}
              value={values.maasTutar}
              onChange={(e) => setField("maasTutar", e.target.value)}
              placeholder={g.placeholders.maasTutar}
            />
          </Field>
        ) : null}
      </Section>

      <Section title={g.sections.travel}>
        <Field label={g.fields.seyahatBaslangic}>
          <input type="date" className={fieldClass} value={values.seyahatBaslangic} onChange={(e) => setField("seyahatBaslangic", e.target.value)} />
        </Field>
        <Field label={g.fields.seyahatBitis}>
          <input type="date" className={fieldClass} value={values.seyahatBitis} onChange={(e) => setField("seyahatBitis", e.target.value)} />
        </Field>
      </Section>

      <Section title={g.fields.masrafKarsilayan}>
        <ChipRow
          value={values.sirketMasrafKarsilayan}
          options={([
            { id: "kenisi" as SirketMasrafKarsilayan, label: g.sirketMasraf.kenisi },
            { id: "sirketimiz" as SirketMasrafKarsilayan, label: g.sirketMasraf.sirketimiz },
            { id: "davetSirket" as SirketMasrafKarsilayan, label: g.sirketMasraf.davetSirket },
            { id: "davetAkraba" as SirketMasrafKarsilayan, label: g.sirketMasraf.davetAkraba },
          ])}
          onChange={(id) => setField("sirketMasrafKarsilayan", id)}
        />
      </Section>

      {values.sirketMasrafKarsilayan === "davetSirket" ? (
        <Field label={g.fields.davetKurum}>
          <input className={fieldClass} value={values.davetKurum} onChange={(e) => setField("davetKurum", e.target.value)} />
        </Field>
      ) : null}

      {values.sirketMasrafKarsilayan === "davetAkraba" ? (
        <Field label={g.fields.yakinAdi}>
          <input className={fieldClass} value={values.yakinAdi} onChange={(e) => setField("yakinAdi", e.target.value)} />
        </Field>
      ) : null}

      <Field label={g.fields.mektupTarihi}>
        <input type="date" className={fieldClass} value={values.mektupTarihi} onChange={(e) => setField("mektupTarihi", e.target.value)} />
      </Field>
    </>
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
