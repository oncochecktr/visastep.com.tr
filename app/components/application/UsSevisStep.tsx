"use client";

import { useMemo } from "react";
import { US_STATES } from "@/lib/application-form/us-states";
import {
  emptySevisSchoolFields,
  type SevisInfo,
} from "@/lib/application-form/sevis-info";
import {
  isUsFmVisaPurpose,
  isUsJ1VisaPurpose,
} from "@/lib/locales/us-visa-purposes";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { FormField } from "./FormField";
import { RadioYesNoField } from "./RadioYesNoField";
import { formPanelClassName, formPanelInsetClassName } from "./form-control-styles";

type Props = {
  data: SevisInfo;
  visaPurposeKey: string;
  onChange: <K extends keyof SevisInfo>(key: K, value: SevisInfo[K]) => void;
  t: ApplicationFormCopy;
};

function SchoolFieldsBlock({
  data,
  onChange,
  stateOptions,
  t,
  required,
  showAddressSectionTitle,
}: {
  data: SevisInfo;
  onChange: Props["onChange"];
  stateOptions: { value: string; label: string }[];
  t: ApplicationFormCopy;
  required: boolean;
  showAddressSectionTitle: boolean;
}) {
  return (
    <div className="space-y-4">
      <FormField
        id="schoolName"
        label={t.fields.sevisSchoolName}
        value={data.schoolName}
        onChange={(v) => onChange("schoolName", v)}
        required={required}
      />
      <FormField
        id="courseOfStudy"
        label={t.fields.sevisCourseOfStudy}
        value={data.courseOfStudy}
        onChange={(v) => onChange("courseOfStudy", v)}
        hint={t.fields.sevisCourseOfStudyHint}
        required={required}
      />
      {showAddressSectionTitle ? (
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.sevisSchoolAddressSection}
        </p>
      ) : null}
      <FormField
        id="schoolStreet1"
        label={t.fields.sevisSchoolStreet1}
        value={data.schoolStreet1}
        onChange={(v) => onChange("schoolStreet1", v)}
        required={required}
      />
      <FormField
        id="schoolStreet2"
        label={t.fields.sevisSchoolStreet2}
        value={data.schoolStreet2}
        onChange={(v) => onChange("schoolStreet2", v)}
        hint={t.fields.sevisSchoolStreet2Hint}
      />
      <FormField
        id="schoolCity"
        label={t.fields.sevisSchoolCity}
        value={data.schoolCity}
        onChange={(v) => onChange("schoolCity", v)}
        required={required}
      />
      <FormField
        id="schoolState"
        label={t.fields.sevisSchoolState}
        value={data.schoolState}
        onChange={(v) => onChange("schoolState", v)}
        as="select"
        options={stateOptions}
        required={required}
      />
      <FormField
        id="schoolZip"
        label={t.fields.sevisSchoolZip}
        value={data.schoolZip}
        onChange={(v) => onChange("schoolZip", v)}
        hint={t.fields.sevisSchoolZipHint}
        required={required}
      />
    </div>
  );
}

export function UsSevisStep({ data, visaPurposeKey, onChange, t }: Props) {
  const isJ1 = isUsJ1VisaPurpose(visaPurposeKey);
  const isFm = isUsFmVisaPurpose(visaPurposeKey);
  const showSchoolForJ = isJ1 && data.intendToStudyInUs === "yes";

  const stateOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      ...US_STATES.map((s) => ({ value: s.value, label: s.label })),
    ],
    [t],
  );

  const clearSchoolFields = () => {
    const cleared = emptySevisSchoolFields();
    for (const [key, val] of Object.entries(cleared)) {
      onChange(key as keyof SevisInfo, val);
    }
  };

  const note = isJ1 ? t.fields.sevisNoteJ : t.fields.sevisNote;

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <div
        className="sm:col-span-2 rounded-md border border-sky-200 bg-sky-50/90 px-4 py-3 text-sm text-sky-950 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100"
        role="note"
      >
        <p className="font-medium">{t.fields.sevisNoteTitle}</p>
        <p className="mt-1 text-sky-900/90 dark:text-sky-200/90">{note}</p>
      </div>

      {/* DS-160 J: SEVIS ID + Program Number (side by side on wide screens) */}
      <FormField
        id="sevisId"
        label={t.fields.sevisId}
        value={data.sevisId}
        onChange={(v) => onChange("sevisId", v.toUpperCase())}
        hint={isJ1 ? t.fields.sevisIdHintJ : t.fields.sevisIdHint}
        required
      />

      {isJ1 ? (
        <FormField
          id="programNumber"
          label={t.fields.sevisProgramNumber}
          value={data.programNumber}
          onChange={(v) => onChange("programNumber", v.toUpperCase())}
          hint={t.fields.sevisProgramNumberHint}
          required
        />
      ) : null}

      {isJ1 ? (
        <div className="sm:col-span-2">
          <RadioYesNoField
            id="intendToStudyInUs"
            label={t.fields.sevisIntendToStudyInUs}
            value={data.intendToStudyInUs}
            onChange={(v) => {
              onChange("intendToStudyInUs", v);
              if (v === "no") clearSchoolFields();
            }}
            yesLabel={t.options.yes}
            noLabel={t.options.no}
            required
          />
        </div>
      ) : null}

      {isJ1 && showSchoolForJ ? (
        <div className={`sm:col-span-2 space-y-4 ${formPanelInsetClassName}`}>
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.sevisJAdditionalSection}
          </p>
          <SchoolFieldsBlock
            data={data}
            onChange={onChange}
            stateOptions={stateOptions}
            t={t}
            required
            showAddressSectionTitle={false}
          />
        </div>
      ) : null}

      {/* DS-160 F/M: school + address always required */}
      {isFm ? (
        <div className={`sm:col-span-2 space-y-4 ${formPanelClassName}`}>
          <SchoolFieldsBlock
            data={data}
            onChange={onChange}
            stateOptions={stateOptions}
            t={t}
            required
            showAddressSectionTitle
          />
        </div>
      ) : null}

      {isJ1 && data.intendToStudyInUs === "" ? (
        <p className="sm:col-span-2 text-xs text-slate-500 dark:text-slate-400">
          {t.fields.sevisJStudyHint}
        </p>
      ) : null}
    </div>
  );
}
