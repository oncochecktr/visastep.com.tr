"use client";

import { useMemo } from "react";
import type { FormerSpouseEntry } from "@/lib/application-form/former-spouse";
import type { ImmediateRelativeEntry } from "@/lib/application-form/immediate-relative";
import type { FamilyInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { RadioYesNoField } from "./RadioYesNoField";
import { UsFamilySpouseSections } from "./UsFamilySpouseSections";

type Props = {
  maritalStatus: string;
  maritalOptions: { value: string; label: string }[];
  onMaritalStatusChange: (value: string) => void;
  data: FamilyInfo;
  onChange: <K extends keyof FamilyInfo>(key: K, value: FamilyInfo[K]) => void;
  onImmediateRelativesChange: (relatives: ImmediateRelativeEntry[]) => void;
  onFormerSpousesChange: (spouses: FormerSpouseEntry[]) => void;
  t: ApplicationFormCopy;
};

type ParentPrefix = "father" | "mother";

function ParentSection({
  prefix,
  title,
  data,
  onChange,
  t,
  showStatus,
}: {
  prefix: ParentPrefix;
  title: string;
  data: FamilyInfo;
  onChange: Props["onChange"];
  t: ApplicationFormCopy;
  showStatus?: boolean;
}) {
  const surnameKey = `${prefix}Surname` as keyof FamilyInfo;
  const surnameDnkKey = `${prefix}SurnameDoesNotKnow` as keyof FamilyInfo;
  const givenKey = `${prefix}GivenNames` as keyof FamilyInfo;
  const givenDnkKey = `${prefix}GivenNamesDoesNotKnow` as keyof FamilyInfo;
  const birthKey = `${prefix}BirthDate` as keyof FamilyInfo;
  const birthDnkKey = `${prefix}BirthDateDoesNotKnow` as keyof FamilyInfo;
  const inUsKey = `${prefix}InUs` as keyof FamilyInfo;
  const statusKey = "motherStatus" as keyof FamilyInfo;

  const surname = data[surnameKey] as string;
  const surnameDnk = data[surnameDnkKey] as string;
  const given = data[givenKey] as string;
  const givenDnk = data[givenDnkKey] as string;
  const birth = data[birthKey] as string;
  const birthDnk = data[birthDnkKey] as string;
  const inUs = data[inUsKey] as string;

  const usStatusOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "S", label: t.options.usRelativeStatusCitizen },
      { value: "C", label: t.options.usRelativeStatusLpr },
      { value: "P", label: t.options.usRelativeStatusNonimmigrant },
      { value: "O", label: t.options.usRelativeStatusOther },
      { value: "D", label: t.options.usRelativeStatusUnknown },
    ],
    [t],
  );

  return (
    <div className="sm:col-span-2 space-y-4 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40">
      <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">{title}</p>

      <div className="space-y-2">
        <FormField
          id={`${prefix}Surname`}
          label={t.fields.parentSurname}
          value={surname}
          onChange={(v) => onChange(surnameKey, v)}
          hint={t.fields.parentSurnameHint}
          required={surnameDnk !== "yes"}
          disabled={surnameDnk === "yes"}
        />
        <DnkCheckbox
          id={`${prefix}SurnameDnk`}
          label={t.fields.parentDoesNotKnow}
          checked={surnameDnk === "yes"}
          onChange={(checked) => {
            onChange(surnameDnkKey, checked ? "yes" : "no");
            if (checked) onChange(surnameKey, "");
          }}
        />
      </div>

      <div className="space-y-2">
        <FormField
          id={`${prefix}GivenNames`}
          label={t.fields.parentGivenNames}
          value={given}
          onChange={(v) => onChange(givenKey, v)}
          hint={t.fields.parentGivenNamesHint}
          required={givenDnk !== "yes"}
          disabled={givenDnk === "yes"}
        />
        <DnkCheckbox
          id={`${prefix}GivenNamesDnk`}
          label={t.fields.parentDoesNotKnow}
          checked={givenDnk === "yes"}
          onChange={(checked) => {
            onChange(givenDnkKey, checked ? "yes" : "no");
            if (checked) onChange(givenKey, "");
          }}
        />
      </div>

      <div className="space-y-2">
        <DateMaskField
          id={`${prefix}BirthDate`}
          label={t.fields.parentBirthDate}
          value={birth}
          onChange={(v) => onChange(birthKey, v)}
          hint={t.fields.dateFormatHint}
          required={birthDnk !== "yes"}
          disabled={birthDnk === "yes"}
        />
        <DnkCheckbox
          id={`${prefix}BirthDateDnk`}
          label={t.fields.parentDoesNotKnow}
          checked={birthDnk === "yes"}
          onChange={(checked) => {
            onChange(birthDnkKey, checked ? "yes" : "no");
            if (checked) onChange(birthKey, "");
          }}
        />
      </div>

      <RadioYesNoField
        id={`${prefix}InUs`}
        label={prefix === "father" ? t.fields.fatherInUs : t.fields.motherInUs}
        value={inUs}
        onChange={(v) => {
          onChange(inUsKey, v);
          if (prefix === "mother" && v === "no") onChange(statusKey, "");
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {showStatus && inUs === "yes" ? (
        <FormField
          id="motherStatus"
          label={t.fields.motherStatus}
          value={data.motherStatus}
          onChange={(v) => onChange(statusKey, v)}
          as="select"
          options={usStatusOptions}
          required
        />
      ) : null}
    </div>
  );
}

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

export function UsFamilyStep({
  maritalStatus,
  maritalOptions,
  onMaritalStatusChange,
  data,
  onChange,
  onImmediateRelativesChange,
  onFormerSpousesChange,
  t,
}: Props) {
  const immRelRelationshipOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "S", label: t.options.immRelSpouse },
      { value: "F", label: t.options.immRelFiance },
      { value: "C", label: t.options.immRelChild },
      { value: "B", label: t.options.immRelSibling },
    ],
    [t],
  );

  const usStatusOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "S", label: t.options.usRelativeStatusCitizen },
      { value: "C", label: t.options.usRelativeStatusLpr },
      { value: "P", label: t.options.usRelativeStatusNonimmigrant },
      { value: "O", label: t.options.usRelativeStatusOther },
      { value: "D", label: t.options.usRelativeStatusUnknown },
    ],
    [t],
  );

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <p className="sm:col-span-2 text-sm text-slate-600 dark:text-slate-400">
        {t.fields.familyIntro}
      </p>
      <p className="sm:col-span-2 text-xs text-slate-500 dark:text-slate-500">{t.fields.familyAdoptedNote}</p>

      <FormReassuranceBanner className="sm:col-span-2">{t.reassurance.family}</FormReassuranceBanner>

      <UsFamilySpouseSections
        maritalStatus={maritalStatus}
        maritalOptions={maritalOptions}
        onMaritalStatusChange={onMaritalStatusChange}
        data={data}
        onChange={onChange}
        onFormerSpousesChange={onFormerSpousesChange}
        t={t}
      />

      <div className="sm:col-span-2 border-t border-slate-200 pt-2 dark:border-slate-700" />

      <ParentSection
        prefix="father"
        title={t.fields.fatherSection}
        data={data}
        onChange={onChange}
        t={t}
      />

      <ParentSection
        prefix="mother"
        title={t.fields.motherSection}
        data={data}
        onChange={onChange}
        t={t}
        showStatus
      />

      <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700" />

      <RadioYesNoField
        id="immediateRelativesInUs"
        label={t.fields.immediateRelativesInUs}
        value={data.immediateRelativesInUs}
        onChange={(v) => {
          onChange("immediateRelativesInUs", v);
          if (v === "no") {
            onImmediateRelativesChange([
              { surname: "", givenNames: "", relationship: "", statusInUs: "" },
            ]);
          }
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        hint={t.fields.immediateRelativesInUsHint}
        required
      />

      {data.immediateRelativesInUs === "yes" ? (
        <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.immediateRelativesSection}
          </p>
          {data.immediateRelatives.map((rel, index) => (
            <div
              key={index}
              className="space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                  {t.fields.immediateRelativeTitle}
                  {data.immediateRelatives.length > 1 ? ` ${index + 1}` : ""}
                </p>
                {data.immediateRelatives.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      onImmediateRelativesChange(
                        data.immediateRelatives.filter((_, i) => i !== index),
                      )
                    }
                    className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                  >
                    {t.fields.immediateRelativeRemove}
                  </button>
                ) : null}
              </div>
              <FormField
                id={`immRelSurname-${index}`}
                label={t.fields.parentSurname}
                value={rel.surname}
                onChange={(v) => {
                  const next = [...data.immediateRelatives];
                  next[index] = { ...next[index], surname: v };
                  onImmediateRelativesChange(next);
                }}
                required
              />
              <FormField
                id={`immRelGivenNames-${index}`}
                label={t.fields.parentGivenNames}
                value={rel.givenNames}
                onChange={(v) => {
                  const next = [...data.immediateRelatives];
                  next[index] = { ...next[index], givenNames: v };
                  onImmediateRelativesChange(next);
                }}
                required
              />
              <FormField
                id={`immRelRelationship-${index}`}
                label={t.fields.immediateRelativeRelationship}
                value={rel.relationship}
                onChange={(v) => {
                  const next = [...data.immediateRelatives];
                  next[index] = { ...next[index], relationship: v };
                  onImmediateRelativesChange(next);
                }}
                as="select"
                options={immRelRelationshipOptions}
                required
              />
              <FormField
                id={`immRelStatus-${index}`}
                label={t.fields.immediateRelativeStatus}
                value={rel.statusInUs}
                onChange={(v) => {
                  const next = [...data.immediateRelatives];
                  next[index] = { ...next[index], statusInUs: v };
                  onImmediateRelativesChange(next);
                }}
                as="select"
                options={usStatusOptions}
                required
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              onImmediateRelativesChange([
                ...data.immediateRelatives,
                { surname: "", givenNames: "", relationship: "", statusInUs: "" },
              ])
            }
            className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 dark:border-slate-600 dark:text-slate-100"
          >
            + {t.fields.immediateRelativeAdd}
          </button>
        </div>
      ) : null}

      <RadioYesNoField
        id="otherRelativesInUs"
        label={t.fields.otherRelativesInUs}
        value={data.otherRelativesInUs}
        onChange={(v) => onChange("otherRelativesInUs", v)}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        hint={t.fields.otherRelativesInUsHint}
        required
      />
    </div>
  );
}
