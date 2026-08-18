"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { HomeCopy, Locale } from "@/lib/locales/home";
import {
  homeBtnOutlineClass,
  homeBtnPrimaryClass,
  homeHeadingClass,
  homeSectionClass,
  homeSectionInnerClass,
  homeSubheadingClass,
  proHomeSelectClass,
} from "./home-styles";

type ChecklistCopy = HomeCopy["checklist"];

const EXCLUDED_COUNTRIES = new Set(["northMacedonia"]);

const sectionCopy = {
  tr: {
    eyebrow: "Turistik Schengen",
    title: "Turistik vize için ülkenizi seçin",
    subtitle:
      "Hedef ülkeye göre başvuru merkezi, ülke notu ve evrak odağını tek ekranda görün; sonra doğru başvuru akışına geçin.",
    selectLabel: "Turistik ülke seçin",
    centerLabel: "Başvuru merkezi",
    noteLabel: "Ülkeye özel not",
    commonTitle: "Ortak hazırlık",
    touristTitle: "Turistik odak",
    cta: "Turistik başvuruya geç",
    guide: "Form ve belge rehberi",
    centerLink: "Merkez sayfası",
    disclaimer:
      "VisaStep resmi kurum değildir; hazırlık ve kontrol desteği sunar. Güncel karar ve evrak listesi ilgili merkez/konsolosluk sistemindedir.",
  },
  en: {
    eyebrow: "Tourist Schengen",
    title: "Choose your country for a tourist visa",
    subtitle:
      "See the application center, country note and document focus for your destination, then continue to the right flow.",
    selectLabel: "Select tourist country",
    centerLabel: "Application center",
    noteLabel: "Country note",
    commonTitle: "Common preparation",
    touristTitle: "Tourist focus",
    cta: "Start tourist application",
    guide: "Form and document guide",
    centerLink: "Center page",
    disclaimer:
      "VisaStep is not an official institution; it provides preparation and review support. Current decisions and document lists belong to the relevant center/consulate.",
  },
  ru: {
    eyebrow: "Туристический Шенген",
    title: "Выберите страну для туристической визы",
    subtitle:
      "Посмотрите визовый центр, заметку по стране и фокус документов, затем перейдите к нужному процессу.",
    selectLabel: "Выберите страну для туризма",
    centerLabel: "Визовый центр",
    noteLabel: "Заметка по стране",
    commonTitle: "Общая подготовка",
    touristTitle: "Туристический фокус",
    cta: "Начать туристическую заявку",
    guide: "Гид по анкете и документам",
    centerLink: "Страница центра",
    disclaimer:
      "VisaStep не является официальным учреждением; мы помогаем с подготовкой и проверкой. Актуальные решения и списки документов определяет соответствующий центр/консульство.",
  },
} as const;

function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex min-w-0 items-start gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2.5 text-sm font-medium leading-snug text-slate-800 shadow-sm shadow-slate-900/[0.02] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100">
      <span className="mt-0.5 text-emerald-500" aria-hidden>
        ✓
      </span>
      <span>{children}</span>
    </li>
  );
}

export function TouristSchengenSection({
  copy,
  locale,
}: {
  copy: ChecklistCopy;
  locale: Locale;
}) {
  const ui = sectionCopy[locale] ?? sectionCopy.tr;
  const countries = useMemo(
    () =>
      copy.schengenCountryOrder
        .filter((id) => !EXCLUDED_COUNTRIES.has(id))
        .map((id) => ({ id, ...copy.schengen.countries[id] }))
        .filter((country): country is { id: string; label: string; center: string; note: string; centerUrl?: string } =>
          Boolean(country.label && country.center && country.note),
        ),
    [copy],
  );

  const [activeId, setActiveId] = useState(() => countries[0]?.id ?? "spain");
  const active = countries.find((country) => country.id === activeId) ?? countries[0];
  const tourist = copy.schengen.categories.turistik;

  if (!active || !tourist) return null;

  const href = `/basvuru/schengen?amac=turistik&ulke=${encodeURIComponent(active.id)}`;
  const commonItems = copy.schengen.basePreview.slice(0, 5);
  const touristItems = [...tourist.preview, ...tourist.extra.filter((item) => !tourist.preview.includes(item))].slice(
    0,
    5,
  );

  return (
    <section
      id="turistik-schengen"
      className={`${homeSectionClass} bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_52%,#eff8ff_100%)] dark:bg-[linear-gradient(180deg,#07111f_0%,#020617_100%)]`}
      aria-labelledby="tourist-schengen-title"
    >
      <div className={homeSectionInnerClass}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:items-start">
          <div className="rounded-2xl border border-sky-200/80 bg-white/85 p-5 shadow-sm shadow-sky-950/[0.04] dark:border-sky-900/40 dark:bg-slate-950/45 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
              {ui.eyebrow}
            </p>
            <h2 id="tourist-schengen-title" className={`${homeHeadingClass} mt-2`}>
              {ui.title}
            </h2>
            <p className={homeSubheadingClass}>{ui.subtitle}</p>

            <label
              htmlFor="tourist-schengen-country"
              className="mt-6 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
            >
              {ui.selectLabel}
            </label>
            <select
              id="tourist-schengen-country"
              value={active.id}
              onChange={(event) => setActiveId(event.target.value)}
              className={proHomeSelectClass}
            >
              {countries.map((country) => (
                <option key={country.id} value={country.id}>
                  {country.label}
                </option>
              ))}
            </select>

            <div className="mt-5 rounded-xl border border-sky-100 bg-sky-50/75 p-4 dark:border-sky-900/40 dark:bg-sky-950/25">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {ui.centerLabel}
              </p>
              <p className="mt-1 text-lg font-semibold text-navy-900 dark:text-slate-50">{active.center}</p>
              {active.centerUrl ? (
                <a
                  href={active.centerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200"
                >
                  {ui.centerLink} →
                </a>
              ) : null}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm shadow-slate-900/[0.04] dark:border-slate-700/80 dark:bg-slate-900/55 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {ui.noteLabel}
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-navy-900 dark:text-slate-50">
                  {active.label}
                </h3>
              </div>
              <span className="inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/35 dark:text-emerald-300">
                {tourist.label}
              </span>
            </div>

            <p className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/75 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-200">
              {active.note}
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {ui.commonTitle}
                </p>
                <ul className="mt-3 grid gap-2">
                  {commonItems.map((item) => (
                    <CheckItem key={item}>{item}</CheckItem>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {ui.touristTitle}
                </p>
                <ul className="mt-3 grid gap-2">
                  {touristItems.map((item) => (
                    <CheckItem key={item}>{item}</CheckItem>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={href} className={`${homeBtnPrimaryClass} w-full justify-center sm:w-auto`}>
                {ui.cta} →
              </Link>
              <Link href="/araclar/schengen-formlar" className={`${homeBtnOutlineClass} w-full justify-center sm:w-auto`}>
                {ui.guide} →
              </Link>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{ui.disclaimer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
