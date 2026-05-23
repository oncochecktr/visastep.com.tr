"use client";

import { useMemo } from "react";
import {
  emptyUsEmployerDetails,
  occupationIsMinimal,
  occupationIsNotEmployed,
  occupationIsStudent,
  occupationNeedsEmployerBlock,
  US_PRESENT_OCCUPATIONS,
} from "@/lib/application-form/us-occupations";
import type { ProfessionInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { UsWorkEducationPreviousSection } from "./UsWorkEducationPreviousSection";
import type { InstitutionAttendanceEntry } from "@/lib/application-form/institution-attendance";
import type { LanguageEntry } from "@/lib/application-form/language-entry";
import type { OrganizationEntry } from "@/lib/application-form/organization-entry";
import type { PreviousEmployerEntry } from "@/lib/application-form/previous-employer";
import type { TravelCountryEntry } from "@/lib/application-form/travel-country-entry";
import { UsWorkEducationAdditionalSection } from "./UsWorkEducationAdditionalSection";

type Props = {
  data: ProfessionInfo;
  onChange: <K extends keyof ProfessionInfo>(key: K, value: ProfessionInfo[K]) => void;
  onPreviousEmployersChange: (rows: PreviousEmployerEntry[]) => void;
  onInstitutionsChange: (rows: InstitutionAttendanceEntry[]) => void;
  onLanguagesChange: (rows: LanguageEntry[]) => void;
  onTravelCountriesChange: (rows: TravelCountryEntry[]) => void;
  onOrganizationsChange: (rows: OrganizationEntry[]) => void;
  t: ApplicationFormCopy;
};

function DnaCheckbox({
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

export function UsWorkEducationStep({
  data,
  onChange,
  onPreviousEmployersChange,
  onInstitutionsChange,
  onLanguagesChange,
  onTravelCountriesChange,
  onOrganizationsChange,
  t,
}: Props) {
  const occ = data.presentOccupation;
  const isStudent = occupationIsStudent(occ);
  const showEmployer = occupationNeedsEmployerBlock(occ);
  const showExplain = occupationIsNotEmployed(occ);
  const showMinimalNote = occupationIsMinimal(occ);

  const occupationOptions = useMemo(() => {
    const labels = t.options as Record<string, string>;
    return [
      { value: "", label: t.options.select },
      ...US_PRESENT_OCCUPATIONS.map((o) => ({
        value: o.value,
        label: labels[o.labelKey] ?? o.value,
      })),
    ];
  }, [t]);

  const handleOccupationChange = (value: string) => {
    onChange("presentOccupation", value);
    const details = emptyUsEmployerDetails();
    for (const [key, val] of Object.entries(details)) {
      onChange(key as keyof ProfessionInfo, val);
    }
  };

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <p className="sm:col-span-2 text-sm text-slate-600 dark:text-slate-400">
        {t.fields.workEducationIntro}
      </p>

      <FormReassuranceBanner className="sm:col-span-2">
        {t.reassurance.workEducation}
      </FormReassuranceBanner>

      <div className="sm:col-span-2">
        <FormField
          id="presentOccupation"
          label={t.fields.presentOccupation}
          value={data.presentOccupation}
          onChange={handleOccupationChange}
          as="select"
          options={occupationOptions}
          hint={t.fields.presentOccupationHint}
          required
        />
      </div>

      {showMinimalNote ? (
        <p className="sm:col-span-2 text-sm text-slate-600 dark:text-slate-400">
          {occ === "RT" ? t.fields.workEducationRetiredNote : t.fields.workEducationHomemakerNote}
        </p>
      ) : null}

      {showExplain ? (
        <div className="sm:col-span-2 space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.notEmployedSection}
          </p>
          <FormField
            id="notEmployedExplain"
            label={t.fields.notEmployedExplain}
            value={data.notEmployedExplain}
            onChange={(v) => onChange("notEmployedExplain", v)}
            as="textarea"
            hint={t.fields.notEmployedExplainHint}
            required
          />
        </div>
      ) : null}

      {showEmployer ? (
        <div className="sm:col-span-2 space-y-4 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {isStudent ? t.fields.presentSchoolSection : t.fields.presentEmployerSection}
          </p>

          <FormField
            id="employer"
            label={isStudent ? t.fields.presentSchoolName : t.fields.presentEmployerName}
            value={data.employer}
            onChange={(v) => onChange("employer", v)}
            required
          />

          <p className="text-sm font-medium text-navy-900 dark:text-slate-100">
            {isStudent ? t.fields.presentSchoolAddressSection : t.fields.presentEmployerAddressSection}
          </p>

          <FormField
            id="employerStreet1"
            label={t.fields.employerStreet1}
            value={data.employerStreet1}
            onChange={(v) => onChange("employerStreet1", v)}
            required
          />
          <FormField
            id="employerStreet2"
            label={t.fields.employerStreet2}
            value={data.employerStreet2}
            onChange={(v) => onChange("employerStreet2", v)}
            hint={t.fields.employerStreet2Hint}
          />
          <FormField
            id="employerCity"
            label={t.fields.employerCity}
            value={data.employerCity}
            onChange={(v) => onChange("employerCity", v)}
            required
          />

          <div className="space-y-2">
            <FormField
              id="employerState"
              label={t.fields.employerState}
              value={data.employerState}
              onChange={(v) => onChange("employerState", v)}
              required={data.employerStateDoesNotApply !== "yes"}
              disabled={data.employerStateDoesNotApply === "yes"}
            />
            <DnaCheckbox
              id="employerStateDna"
              label={t.fields.doesNotApply}
              checked={data.employerStateDoesNotApply === "yes"}
              onChange={(checked) => {
                onChange("employerStateDoesNotApply", checked ? "yes" : "no");
                if (checked) onChange("employerState", "");
              }}
            />
          </div>

          <div className="space-y-2">
            <FormField
              id="employerZip"
              label={t.fields.employerZip}
              value={data.employerZip}
              onChange={(v) => onChange("employerZip", v)}
              required={data.employerZipDoesNotApply !== "yes"}
              disabled={data.employerZipDoesNotApply === "yes"}
            />
            <DnaCheckbox
              id="employerZipDna"
              label={t.fields.doesNotApply}
              checked={data.employerZipDoesNotApply === "yes"}
              onChange={(checked) => {
                onChange("employerZipDoesNotApply", checked ? "yes" : "no");
                if (checked) onChange("employerZip", "");
              }}
            />
          </div>

          <FormField
            id="employerPhone"
            label={t.fields.employerPhone}
            type="tel"
            value={data.employerPhone}
            onChange={(v) => onChange("employerPhone", v.replace(/\D/g, "").slice(0, 15))}
            required
          />
          <FormField
            id="employerCountry"
            label={t.fields.employerCountry}
            value={data.employerCountry}
            onChange={(v) => onChange("employerCountry", v)}
            hint={t.fields.employerCountryHint}
            required
          />

          <DateMaskField
            id="employmentStartDate"
            label={t.fields.employmentStartDate}
            value={data.employmentStartDate}
            onChange={(v) => onChange("employmentStartDate", v)}
            hint={t.fields.dateFormatHint}
            required
          />

          <div className="space-y-2">
            <FormField
              id="monthlyIncome"
              label={t.fields.monthlyIncomeLocal}
              value={data.monthlyIncome}
              onChange={(v) => onChange("monthlyIncome", v.replace(/\D/g, "").slice(0, 12))}
              inputMode="numeric"
              required={data.monthlyIncomeDoesNotApply !== "yes"}
              disabled={data.monthlyIncomeDoesNotApply === "yes"}
              hint={t.fields.monthlyIncomeLocalHint}
            />
            <DnaCheckbox
              id="monthlyIncomeDna"
              label={t.fields.doesNotApply}
              checked={data.monthlyIncomeDoesNotApply === "yes"}
              onChange={(checked) => {
                onChange("monthlyIncomeDoesNotApply", checked ? "yes" : "no");
                if (checked) onChange("monthlyIncome", "");
              }}
            />
          </div>

          <FormField
            id="jobDuties"
            label={t.fields.jobDuties}
            value={data.jobDuties}
            onChange={(v) => onChange("jobDuties", v)}
            as="textarea"
            hint={isStudent ? t.fields.jobDutiesStudentHint : t.fields.jobDutiesHint}
            required
          />
        </div>
      ) : null}

      <UsWorkEducationPreviousSection
        data={data}
        onChange={onChange}
        onPreviousEmployersChange={onPreviousEmployersChange}
        onInstitutionsChange={onInstitutionsChange}
        t={t}
      />

      <UsWorkEducationAdditionalSection
        data={data}
        onChange={onChange}
        onLanguagesChange={onLanguagesChange}
        onTravelCountriesChange={onTravelCountriesChange}
        onOrganizationsChange={onOrganizationsChange}
        t={t}
      />
    </div>
  );
}
