"use client";

import { useMemo } from "react";
import {
  emptyCurrentSpouseFields,
  emptyFormerSpouseFields,
  needsCurrentSpouse,
  needsFormerSpouse,
  parseFormerSpouseCount,
} from "@/lib/application-form/family-spouse";
import type { FormerSpouseEntry } from "@/lib/application-form/former-spouse";
import { MAX_FORMER_SPOUSES, resizeFormerSpouses } from "@/lib/application-form/former-spouse";
import type { FamilyInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";

type FamilyOnChange = <K extends keyof FamilyInfo>(key: K, value: FamilyInfo[K]) => void;

type Props = {
  maritalStatus: string;
  maritalOptions: { value: string; label: string }[];
  onMaritalStatusChange: (value: string) => void;
  data: FamilyInfo;
  onChange: FamilyOnChange;
  onFormerSpousesChange: (spouses: FormerSpouseEntry[]) => void;
  t: ApplicationFormCopy;
};

function DnkCheckbox({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600"
      />
      {label}
    </label>
  );
}

function BirthPlaceFields({
  prefix,
  cityKey,
  cityDnkKey,
  countryKey,
  data,
  onChange,
  t,
}: {
  prefix: string;
  cityKey: keyof FamilyInfo;
  cityDnkKey: keyof FamilyInfo;
  countryKey: keyof FamilyInfo;
  data: FamilyInfo;
  onChange: FamilyOnChange;
  t: ApplicationFormCopy;
}) {
  const city = data[cityKey] as string;
  const cityDnk = data[cityDnkKey] as string;

  return (
    <div className="space-y-3 rounded-md border border-slate-200 p-3 dark:border-slate-600">
      <p className="text-sm font-medium text-navy-900 dark:text-slate-100">{t.fields.spouseBirthPlaceSection}</p>
      <div className="space-y-2">
        <FormField
          id={`${prefix}BirthCity`}
          label={t.fields.spouseBirthCity}
          value={city}
          onChange={(v) => onChange(cityKey, v)}
          required={cityDnk !== "yes"}
          disabled={cityDnk === "yes"}
        />
        <DnkCheckbox
          id={`${prefix}BirthCityDnk`}
          label={t.fields.parentDoesNotKnow}
          checked={cityDnk === "yes"}
          onChange={(checked) => {
            onChange(cityDnkKey, checked ? "yes" : "no");
            if (checked) onChange(cityKey, "");
          }}
        />
      </div>
      <FormField
        id={`${prefix}BirthCountry`}
        label={t.fields.spouseBirthCountry}
        value={data[countryKey] as string}
        onChange={(v) => onChange(countryKey, v)}
        required
      />
    </div>
  );
}

function CurrentSpouseBlock({
  data,
  onChange,
  t,
  deceased,
}: Pick<Props, "data" | "onChange" | "t"> & { deceased?: boolean }) {
  const addressOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "H", label: t.options.spouseAddressHome },
      { value: "U", label: t.options.spouseAddressUsContact },
      { value: "O", label: t.options.spouseAddressOther },
      { value: "D", label: t.options.spouseAddressUnknown },
    ],
    [t],
  );

  return (
    <div className="sm:col-span-2 space-y-4 rounded-md border border-violet-200 bg-violet-50/60 p-4 dark:border-violet-800 dark:bg-violet-950/30">
      <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
        {deceased ? t.fields.deceasedSpouseSection : t.fields.currentSpouseSection}
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-500">
        {deceased ? t.fields.deceasedSpouseNote : t.fields.currentSpouseNote}
      </p>
      <FormField
        id="spouseSurname"
        label={t.fields.spouseSurname}
        value={data.spouseSurname}
        onChange={(v) => onChange("spouseSurname", v)}
        required
      />
      <FormField
        id="spouseGivenNames"
        label={t.fields.spouseGivenNames}
        value={data.spouseGivenNames}
        onChange={(v) => onChange("spouseGivenNames", v)}
        required
      />
      <DateMaskField
        id="spouseBirthDate"
        label={t.fields.spouseBirthDate}
        value={data.spouseBirthDate}
        onChange={(v) => onChange("spouseBirthDate", v)}
        hint={t.fields.dateFormatHint}
        required
      />
      <FormField
        id="spouseNationality"
        label={t.fields.spouseNationality}
        value={data.spouseNationality}
        onChange={(v) => onChange("spouseNationality", v)}
        hint={t.fields.spouseNationalityHint}
        required
      />
      <BirthPlaceFields
        prefix="spouse"
        cityKey="spouseBirthCity"
        cityDnkKey="spouseBirthCityDoesNotKnow"
        countryKey="spouseBirthCountry"
        data={data}
        onChange={onChange}
        t={t}
      />
      {!deceased ? (
        <FormField
          id="spouseAddressType"
          label={t.fields.spouseAddressType}
          value={data.spouseAddressType}
          onChange={(v) => onChange("spouseAddressType", v)}
          as="select"
          options={addressOptions}
          hint={t.fields.spouseAddressTypeHint}
          required
        />
      ) : null}
    </div>
  );
}

function FormerSpouseBlock({
  data,
  onChange,
  onFormerSpousesChange,
  t,
}: Pick<Props, "data" | "onChange" | "onFormerSpousesChange" | "t">) {
  const endHowOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "D", label: t.options.marriageEndDivorce },
      { value: "A", label: t.options.marriageEndAnnulment },
      { value: "O", label: t.options.marriageEndOther },
    ],
    [t],
  );

  const countOptions = useMemo(
    () =>
      Array.from({ length: MAX_FORMER_SPOUSES }, (_, i) => {
        const n = String(i + 1);
        return { value: n, label: n };
      }),
    [],
  );

  const count = parseFormerSpouseCount(data.numberOfFormerSpouses || "1");
  const spouses = data.formerSpouses.slice(0, count);

  const handleCountChange = (value: string) => {
    onChange("numberOfFormerSpouses", value);
    onFormerSpousesChange(resizeFormerSpouses(data.formerSpouses, parseFormerSpouseCount(value)));
  };

  const updateSpouse = (index: number, patch: Partial<FormerSpouseEntry>) => {
    const next = [...data.formerSpouses];
    next[index] = { ...next[index], ...patch };
    onFormerSpousesChange(next);
  };

  return (
    <div className="sm:col-span-2 space-y-4 rounded-md border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-800 dark:bg-amber-950/30">
      <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
        {t.fields.formerSpouseSection}
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-500">{t.fields.formerSpouseNote}</p>

      <FormField
        id="numberOfFormerSpouses"
        label={t.fields.numberOfFormerSpouses}
        value={data.numberOfFormerSpouses || "1"}
        onChange={handleCountChange}
        as="select"
        options={countOptions}
        required
      />

      {spouses.map((spouse, index) => (
        <div
          key={index}
          className="space-y-3 rounded-md border border-amber-100 bg-white/80 p-4 dark:border-amber-900 dark:bg-slate-900/40"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
              {t.fields.formerSpouseEntryTitle}
              {count > 1 ? ` ${index + 1}` : ""}
            </p>
            {count > 1 ? (
              <button
                type="button"
                onClick={() => {
                  const nextCount = Math.max(1, count - 1);
                  onChange("numberOfFormerSpouses", String(nextCount));
                  onFormerSpousesChange(
                    data.formerSpouses.filter((_, i) => i !== index).slice(0, nextCount),
                  );
                }}
                className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
              >
                {t.fields.formerSpouseRemove}
              </button>
            ) : null}
          </div>

          <FormField
            id={`formerSpouseSurname-${index}`}
            label={t.fields.spouseSurname}
            value={spouse.surname}
            onChange={(v) => updateSpouse(index, { surname: v })}
            required
          />
          <FormField
            id={`formerSpouseGivenNames-${index}`}
            label={t.fields.spouseGivenNames}
            value={spouse.givenNames}
            onChange={(v) => updateSpouse(index, { givenNames: v })}
            required
          />
          <DateMaskField
            id={`formerSpouseBirthDate-${index}`}
            label={t.fields.spouseBirthDate}
            value={spouse.birthDate}
            onChange={(v) => updateSpouse(index, { birthDate: v })}
            hint={t.fields.dateFormatHint}
            required
          />
          <FormField
            id={`formerSpouseNationality-${index}`}
            label={t.fields.spouseNationality}
            value={spouse.nationality}
            onChange={(v) => updateSpouse(index, { nationality: v })}
            required
          />

          <div className="space-y-3 rounded-md border border-slate-200 p-3 dark:border-slate-600">
            <p className="text-sm font-medium text-navy-900 dark:text-slate-100">
              {t.fields.spouseBirthPlaceSection}
            </p>
            <div className="space-y-2">
              <FormField
                id={`formerSpouseBirthCity-${index}`}
                label={t.fields.spouseBirthCity}
                value={spouse.birthCity}
                onChange={(v) => updateSpouse(index, { birthCity: v })}
                required={spouse.birthCityDoesNotKnow !== "yes"}
                disabled={spouse.birthCityDoesNotKnow === "yes"}
              />
              <DnkCheckbox
                id={`formerSpouseBirthCityDnk-${index}`}
                label={t.fields.parentDoesNotKnow}
                checked={spouse.birthCityDoesNotKnow === "yes"}
                onChange={(checked) => {
                  updateSpouse(index, {
                    birthCityDoesNotKnow: checked ? "yes" : "no",
                    birthCity: checked ? "" : spouse.birthCity,
                  });
                }}
              />
            </div>
            <FormField
              id={`formerSpouseBirthCountry-${index}`}
              label={t.fields.spouseBirthCountry}
              value={spouse.birthCountry}
              onChange={(v) => updateSpouse(index, { birthCountry: v })}
              required
            />
          </div>

          <DateMaskField
            id={`formerSpouseMarriageDate-${index}`}
            label={t.fields.formerSpouseMarriageDate}
            value={spouse.marriageDate}
            onChange={(v) => updateSpouse(index, { marriageDate: v })}
            hint={t.fields.dateFormatHint}
            required
          />
          <DateMaskField
            id={`formerSpouseMarriageEndDate-${index}`}
            label={t.fields.formerSpouseMarriageEndDate}
            value={spouse.marriageEndDate}
            onChange={(v) => updateSpouse(index, { marriageEndDate: v })}
            hint={t.fields.dateFormatHint}
            required
          />
          <FormField
            id={`formerSpouseMarriageEndHow-${index}`}
            label={t.fields.formerSpouseMarriageEndHow}
            value={spouse.marriageEndHow}
            onChange={(v) => updateSpouse(index, { marriageEndHow: v })}
            as="select"
            options={endHowOptions}
            required
          />
          <FormField
            id={`formerSpouseMarriageEndCountry-${index}`}
            label={t.fields.formerSpouseMarriageEndCountry}
            value={spouse.marriageEndCountry}
            onChange={(v) => updateSpouse(index, { marriageEndCountry: v })}
            required
          />
        </div>
      ))}

      {count < MAX_FORMER_SPOUSES ? (
        <button
          type="button"
          onClick={() => {
            const nextCount = count + 1;
            onChange("numberOfFormerSpouses", String(nextCount));
            onFormerSpousesChange(resizeFormerSpouses(data.formerSpouses, nextCount));
          }}
          className="touch-manipulation w-full rounded-md border border-dashed border-amber-400 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-amber-600 dark:border-amber-700 dark:text-slate-100"
        >
          + {t.fields.formerSpouseAdd}
        </button>
      ) : null}
    </div>
  );
}

export function UsFamilySpouseSections({
  maritalStatus,
  maritalOptions,
  onMaritalStatusChange,
  data,
  onChange,
  onFormerSpousesChange,
  t,
}: Props) {
  const handleMaritalChange = (value: string) => {
    onMaritalStatusChange(value);
    if (!needsCurrentSpouse(value)) {
      for (const [key, val] of Object.entries(emptyCurrentSpouseFields())) {
        onChange(key as keyof FamilyInfo, val);
      }
    }
    if (!needsFormerSpouse(value)) {
      for (const [key, val] of Object.entries(emptyFormerSpouseFields())) {
        onChange(key as keyof FamilyInfo, val);
      }
      onFormerSpousesChange(emptyFormerSpouseFields().formerSpouses);
    }
  };

  const showCurrent = needsCurrentSpouse(maritalStatus);
  const showFormer = needsFormerSpouse(maritalStatus);
  const isWidowed = maritalStatus === "widowed";

  return (
    <>
      <div className="sm:col-span-2 space-y-2 rounded-md border border-slate-200 bg-white p-4 dark:border-slate-600 dark:bg-slate-900/50">
        <FormField
          id="familyMaritalStatus"
          label={t.fields.maritalStatus}
          value={maritalStatus}
          onChange={handleMaritalChange}
          as="select"
          options={maritalOptions}
          hint={t.fields.familyMaritalStatusHint}
          required
        />
      </div>

      {showCurrent ? (
        <CurrentSpouseBlock data={data} onChange={onChange} t={t} deceased={isWidowed} />
      ) : null}

      {showFormer ? (
        <FormerSpouseBlock
          data={data}
          onChange={onChange}
          onFormerSpousesChange={onFormerSpousesChange}
          t={t}
        />
      ) : null}

      {maritalStatus === "single" || maritalStatus === "other" ? (
        <p className="sm:col-span-2 text-xs text-slate-500 dark:text-slate-500">
          {t.fields.familyNoSpouseNote}
        </p>
      ) : null}
    </>
  );
}
