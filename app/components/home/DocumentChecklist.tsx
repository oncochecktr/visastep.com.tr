"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { HomeCopy } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { proHomeSelectClass } from "./home-styles";
import { ChecklistContextNote } from "./ChecklistContextNote";
import { ChecklistOfficialSources } from "./ChecklistOfficialSources";
import { IconCheck } from "./HomeIcons";

type ChecklistCopy = HomeCopy["checklist"];
type UsTypeKey = keyof NonNullable<ChecklistCopy["us"]>["types"];
type SchengenCategoryKey = keyof NonNullable<ChecklistCopy["schengen"]>["categories"];
type SchengenCountryKey = keyof NonNullable<ChecklistCopy["schengen"]>["countries"];

type Region = "us" | "schengen";

function ChecklistWhatsAppCta({ copy }: { copy: ChecklistCopy }) {
  const cta = "whatsappCta" in copy ? copy.whatsappCta : null;
  if (!cta) return null;

  return (
    <div className="mt-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-800/50">
      <div>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{cta.text}</p>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{cta.sub}</p>
      </div>
      <a
        href={whatsappHref(cta.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
      >
        {cta.btn} →
      </a>
    </div>
  );
}

function ChecklistOfficialSourcesBlock({ copy }: { copy: ChecklistCopy }) {
  const sources = copy.officialSources;
  if (!sources) return null;

  return (
    <ChecklistOfficialSources
      title={sources.title}
      links={sources.links}
      disclaimer={sources.disclaimer}
      opensInNewTab={sources.opensInNewTab}
    />
  );
}

function ChecklistCenterLine({
  prefix,
  center,
  centerUrl,
}: {
  prefix: string;
  center: string;
  centerUrl?: string;
}) {
  return (
    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
      {prefix}:{" "}
      {centerUrl ? (
        <a
          href={centerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-sky-700 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-900 dark:text-sky-400 dark:hover:text-sky-300"
        >
          {center}
        </a>
      ) : (
        <span className="font-medium text-slate-700 dark:text-slate-300">{center}</span>
      )}
    </p>
  );
}

function ChecklistHelperNote({ text, title }: { text?: string; title?: string }) {
  if (!text) return null;

  return (
    <ChecklistContextNote
      title={title ?? "Note"}
      body={text}
      className="mt-4 max-w-2xl"
    />
  );
}

function useUsChecklist(copy: ChecklistCopy) {
  const us = copy.us!;
  const typeKeys = Object.keys(us.types) as UsTypeKey[];
  const [visaType, setVisaType] = useState<UsTypeKey>(typeKeys[0] ?? "b1b2");
  const activeType = us.types[visaType] ?? us.types.b1b2;

  const previewItems = useMemo(() => {
    const fromBase = us.basePreview.slice(0, 4);
    const fromType = activeType.preview.slice(0, 3);
    return [...fromBase, ...fromType];
  }, [us.basePreview, activeType.preview]);

  return { us, typeKeys, visaType, setVisaType, activeType, previewItems };
}

export function DocumentChecklist({ copy }: { copy: ChecklistCopy }) {
  if (copy.us && copy.schengen) {
    return <DualRegionDocumentChecklist copy={copy} />;
  }
  if (copy.us) {
    return <UsDocumentChecklist copy={copy} />;
  }
  if (copy.schengen) {
    return <SchengenDocumentChecklist copy={copy} />;
  }
  return <LegacyCountryChecklist copy={copy} />;
}

function DualRegionDocumentChecklist({ copy }: { copy: ChecklistCopy }) {
  const [region, setRegion] = useState<Region>("us");

  return (
    <section
      id="kontrol-listesi"
      className="scroll-mt-20 border-b border-slate-100 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-900/50 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{copy.subtitle}</p>

        {copy.jsonInfo ? (
          <ChecklistContextNote
            title={
              "jsonInfoDisclosureTitle" in copy && copy.jsonInfoDisclosureTitle
                ? copy.jsonInfoDisclosureTitle
                : copy.title
            }
            body={copy.jsonInfo}
          />
        ) : null}

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={copy.regionLabel}>
          <button
            type="button"
            role="tab"
            aria-selected={region === "us"}
            onClick={() => setRegion("us")}
            className={`touch-manipulation rounded-md px-4 py-2.5 text-sm font-semibold transition ${
              region === "us"
                ? "bg-navy-900 text-white dark:bg-sky-600"
                : "border border-slate-200 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400"
            }`}
          >
            {copy.regionUs}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={region === "schengen"}
            onClick={() => setRegion("schengen")}
            className={`touch-manipulation rounded-md px-4 py-2.5 text-sm font-semibold transition ${
              region === "schengen"
                ? "bg-navy-900 text-white dark:bg-sky-600"
                : "border border-slate-200 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400"
            }`}
          >
            {copy.regionSchengen}
          </button>
        </div>

        <div className="mt-8">
          {region === "us" ? (
            <UsChecklistPanel copy={copy} />
          ) : (
            <SchengenChecklistPanel copy={copy} />
          )}
        </div>

        <ChecklistOfficialSourcesBlock copy={copy} />

        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-slate-500 dark:text-slate-500">
          {copy.disclaimer}
        </p>
        <ChecklistWhatsAppCta copy={copy} />
      </div>
    </section>
  );
}

function UsDocumentChecklist({ copy }: { copy: ChecklistCopy }) {
  return (
    <section
      id="kontrol-listesi"
      className="scroll-mt-20 border-b border-slate-100 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-900/50 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{copy.subtitle}</p>
        {copy.jsonInfo ? (
          <ChecklistContextNote
            title={
              "jsonInfoDisclosureTitle" in copy && copy.jsonInfoDisclosureTitle
                ? copy.jsonInfoDisclosureTitle
                : copy.title
            }
            body={copy.jsonInfo}
          />
        ) : null}
        <UsChecklistPanel copy={copy} />
        <ChecklistOfficialSourcesBlock copy={copy} />
        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-slate-500 dark:text-slate-500">
          {copy.disclaimer}
        </p>
        <ChecklistWhatsAppCta copy={copy} />
      </div>
    </section>
  );
}

function SchengenDocumentChecklist({ copy }: { copy: ChecklistCopy }) {
  return (
    <section
      id="kontrol-listesi"
      className="scroll-mt-20 border-b border-slate-100 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-900/50 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{copy.subtitle}</p>
        <SchengenChecklistPanel copy={copy} />
        <ChecklistOfficialSourcesBlock copy={copy} />
        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-slate-500 dark:text-slate-500">
          {copy.disclaimer}
        </p>
        <ChecklistWhatsAppCta copy={copy} />
      </div>
    </section>
  );
}

function useSchengenChecklist(copy: ChecklistCopy) {
  const schengen = copy.schengen!;
  const countryKeys = copy.schengenCountryOrder as SchengenCountryKey[];
  const categoryKeys = copy.schengenCategoryOrder as SchengenCategoryKey[];
  const [country, setCountry] = useState<SchengenCountryKey>(countryKeys[0] ?? "spain");
  const [category, setCategory] = useState<SchengenCategoryKey>(categoryKeys[0] ?? "turistik");

  const activeCountry = schengen.countries[country] ?? schengen.countries.spain;
  const activeCategory = schengen.categories[category] ?? schengen.categories.turistik;

  const previewItems = useMemo(() => {
    const fromBase = schengen.basePreview.slice(0, 4);
    const fromCategory = activeCategory.preview.slice(0, 3);
    return [...fromBase, ...fromCategory];
  }, [schengen.basePreview, activeCategory.preview]);

  return {
    schengen,
    countryKeys,
    categoryKeys,
    country,
    setCountry,
    category,
    setCategory,
    activeCountry,
    activeCategory,
    previewItems,
  };
}

function SchengenChecklistPanel({ copy }: { copy: ChecklistCopy }) {
  const {
    schengen,
    countryKeys,
    categoryKeys,
    country,
    setCountry,
    category,
    setCategory,
    activeCountry,
    activeCategory,
    previewItems,
  } = useSchengenChecklist(copy);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const countrySelectId = useId();
  const categorySelectId = useId();

  const openModal = useCallback(() => dialogRef.current?.showModal(), []);
  const closeModal = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = () => closeModal();
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [closeModal]);

  return (
    <>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={countrySelectId} className="text-sm font-medium text-navy-900 dark:text-slate-200">
            {copy.countryLabel}
          </label>
          <select
            id={countrySelectId}
            value={country}
            onChange={(e) => setCountry(e.target.value as SchengenCountryKey)}
            className={proHomeSelectClass}
          >
            {countryKeys.map((key) => (
              <option key={key} value={key}>
                {schengen.countries[key].label}
              </option>
            ))}
          </select>
          <ChecklistCenterLine
            prefix={copy.centerPrefix}
            center={activeCountry.center}
            centerUrl={"centerUrl" in activeCountry ? activeCountry.centerUrl : undefined}
          />
        </div>

        <div>
          <label htmlFor={categorySelectId} className="text-sm font-medium text-navy-900 dark:text-slate-200">
            {copy.categoryLabel}
          </label>
          <select
            id={categorySelectId}
            value={category}
            onChange={(e) => setCategory(e.target.value as SchengenCategoryKey)}
            className={proHomeSelectClass}
          >
            {categoryKeys.map((key) => {
              const cat = schengen.categories[key];
              return (
                <option key={key} value={key}>
                  {cat.description ? `${cat.label} — ${cat.description}` : cat.label}
                </option>
              );
            })}
          </select>
          {activeCategory.description ? (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{activeCategory.description}</p>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{schengen.baseNote}</p>

      <ChecklistHelperNote
        text={copy.helper}
        title={"helperDisclosureTitle" in copy ? copy.helperDisclosureTitle : undefined}
      />

      <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {previewItems.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <IconCheck className="shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={openModal}
        className="touch-manipulation mt-6 w-full rounded-md border border-navy-900 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition hover:bg-slate-50 sm:w-auto dark:border-sky-500 dark:bg-slate-900 dark:text-sky-400 dark:hover:bg-slate-800"
      >
        {copy.viewAll}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-navy-950/60 open:flex open:max-h-[min(90dvh,36rem)] open:flex-col dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-700">
          <h3 id={titleId} className="pr-4 text-lg font-semibold text-navy-900 dark:text-slate-50">
            {activeCategory.modalTitle} — {activeCountry.label}
          </h3>
          <button
            type="button"
            onClick={closeModal}
            className="touch-manipulation shrink-0 rounded-md px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {copy.modalClose}
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">{copy.schengenCommonSection}</p>
          <ul className="mt-2">
            {schengen.base.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 border-b border-slate-100 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300"
              >
                <IconCheck className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm font-semibold text-navy-900 dark:text-slate-100">{copy.schengenCategorySection}</p>
          <p className="mt-1 text-xs font-medium text-sky-700 dark:text-sky-400">{activeCategory.label}</p>
          <ul className="mt-2">
            {activeCategory.extra.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 border-b border-slate-100 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300"
              >
                <IconCheck className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-md border border-slate-200 bg-slate-50/80 px-3 py-3 dark:border-slate-600 dark:bg-slate-800/50">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{copy.schengenCountryNoteTitle}</p>
            <p className="mt-1 text-sm font-medium text-navy-900 dark:text-slate-100">
              {activeCountry.label} — {copy.centerPrefix}:{" "}
              {"centerUrl" in activeCountry && activeCountry.centerUrl ? (
                <a
                  href={activeCountry.centerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 underline decoration-sky-600/40 underline-offset-2 dark:text-sky-400"
                >
                  {activeCountry.center}
                </a>
              ) : (
                activeCountry.center
              )}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{activeCountry.note}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}

function UsChecklistPanel({ copy }: { copy: ChecklistCopy }) {
  const { us, typeKeys, visaType, setVisaType, activeType, previewItems } = useUsChecklist(copy);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const visaTypeSelectId = useId();

  const openModal = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const closeModal = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = () => closeModal();
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [closeModal]);

  const activeNote = "note" in activeType && activeType.note ? activeType.note : null;

  return (
    <>
        <div className="mt-6 max-w-md">
          <label htmlFor={visaTypeSelectId} className="text-sm font-medium text-navy-900 dark:text-slate-200">
            {copy.typeLabel}
          </label>
          <select
            id={visaTypeSelectId}
            value={visaType}
            onChange={(e) => setVisaType(e.target.value as UsTypeKey)}
            className={proHomeSelectClass}
          >
            {typeKeys.map((key) => (
              <option key={key} value={key}>
                {us.types[key].label}
              </option>
            ))}
          </select>
          {activeNote ? (
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{activeNote}</p>
          ) : null}
        </div>

        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{us.baseNote}</p>

        <ChecklistHelperNote
        text={copy.helper}
        title={"helperDisclosureTitle" in copy ? copy.helperDisclosureTitle : undefined}
      />

        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {previewItems.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              <IconCheck className="shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={openModal}
          className="touch-manipulation mt-6 w-full rounded-md border border-navy-900 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition hover:bg-slate-50 sm:w-auto dark:border-sky-500 dark:bg-slate-900 dark:text-sky-400 dark:hover:bg-slate-800"
        >
          {copy.viewAll}
        </button>

        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-navy-950/60 open:flex open:max-h-[min(90dvh,36rem)] open:flex-col dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-700">
            <h3 id={titleId} className="pr-4 text-lg font-semibold text-navy-900 dark:text-slate-50">
              {activeType.modalTitle}
            </h3>
            <button
              type="button"
              onClick={closeModal}
              className="touch-manipulation shrink-0 rounded-md px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {copy.modalClose}
            </button>
          </div>
          <div className="overflow-y-auto px-5 py-4">
            <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">{copy.commonSection}</p>
            <ul className="mt-2">
              {us.base.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 border-b border-slate-100 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300"
                >
                  <IconCheck className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{us.baseNote}</p>

            <p className="mt-6 text-sm font-semibold text-navy-900 dark:text-slate-100">{copy.extraSection}</p>
            <p className="mt-1 text-xs font-medium text-sky-700 dark:text-sky-400">{activeType.label}</p>
            <ul className="mt-2">
              {activeType.extra.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 border-b border-slate-100 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300"
                >
                  <IconCheck className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {"note" in activeType && activeType.note ? (
              <p className="mt-4 rounded-md border border-amber-100 bg-amber-50/80 px-3 py-2 text-sm text-amber-950 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-100">
                {activeType.note}
              </p>
            ) : null}
          </div>
        </dialog>
    </>
  );
}

type CountryKey = keyof ChecklistCopy["countries"];

function LegacyCountryChecklist({ copy }: { copy: ChecklistCopy }) {
  const countryKeys = Object.keys(copy.countries) as CountryKey[];
  const [country, setCountry] = useState<CountryKey>(countryKeys[0] ?? "general");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const active = copy.countries[country] ?? copy.countries.general;

  const openModal = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const closeModal = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = () => closeModal();
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [closeModal]);

  return (
    <section id="kontrol-listesi" className="scroll-mt-20 border-b border-slate-100 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-900/50 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{copy.subtitle}</p>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label={copy.countryLabel}>
          {countryKeys.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={country === key}
              onClick={() => setCountry(key)}
              className={`touch-manipulation rounded-md px-3 py-2 text-sm font-semibold transition ${
                country === key
                  ? "bg-navy-900 text-white dark:bg-sky-600"
                  : "border border-slate-200 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400"
              }`}
            >
              {copy.countries[key].label}
            </button>
          ))}
        </div>

        <ChecklistHelperNote
        text={copy.helper}
        title={"helperDisclosureTitle" in copy ? copy.helperDisclosureTitle : undefined}
      />

        <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {active.preview.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              <IconCheck className="text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={openModal}
          className="touch-manipulation mt-6 w-full rounded-md border border-navy-900 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition hover:bg-slate-50 sm:w-auto dark:border-sky-500 dark:bg-slate-900 dark:text-sky-400 dark:hover:bg-slate-800"
        >
          {copy.viewAll}
        </button>

        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-navy-950/60 open:flex open:max-h-[min(90dvh,32rem)] open:flex-col dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-700">
            <h3 id={titleId} className="text-lg font-semibold text-navy-900 dark:text-slate-50">
              {active.modalTitle}
            </h3>
            <button
              type="button"
              onClick={closeModal}
              className="touch-manipulation rounded-md px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {copy.modalClose}
            </button>
          </div>
          <ul className="overflow-y-auto px-5 py-4">
            {active.full.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 border-b border-slate-100 py-3 text-sm text-slate-700 last:border-0 dark:border-slate-800 dark:text-slate-300"
              >
                <IconCheck className="text-emerald-600 dark:text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </dialog>
        <ChecklistWhatsAppCta copy={copy} />
      </div>
    </section>
  );
}
