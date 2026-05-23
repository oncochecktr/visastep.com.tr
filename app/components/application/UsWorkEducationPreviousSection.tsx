"use client";

import type { InstitutionAttendanceEntry } from "@/lib/application-form/institution-attendance";
import { MAX_INSTITUTIONS } from "@/lib/application-form/institution-attendance";
import type { PreviousEmployerEntry } from "@/lib/application-form/previous-employer";
import { MAX_PREVIOUS_EMPLOYERS } from "@/lib/application-form/previous-employer";
import { emptyInstitutionAttendance } from "@/lib/application-form/institution-attendance";
import { emptyPreviousEmployer } from "@/lib/application-form/previous-employer";
import type { ProfessionInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { RadioYesNoField } from "./RadioYesNoField";

type Props = {
  data: ProfessionInfo;
  onChange: <K extends keyof ProfessionInfo>(key: K, value: ProfessionInfo[K]) => void;
  onPreviousEmployersChange: (rows: PreviousEmployerEntry[]) => void;
  onInstitutionsChange: (rows: InstitutionAttendanceEntry[]) => void;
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

export function UsWorkEducationPreviousSection({
  data,
  onChange,
  onPreviousEmployersChange,
  onInstitutionsChange,
  t,
}: Props) {
  const updateEmployer = (index: number, patch: Partial<PreviousEmployerEntry>) => {
    const next = [...data.previousEmployers];
    next[index] = { ...next[index], ...patch };
    onPreviousEmployersChange(next);
  };

  const updateInstitution = (index: number, patch: Partial<InstitutionAttendanceEntry>) => {
    const next = [...data.institutions];
    next[index] = { ...next[index], ...patch };
    onInstitutionsChange(next);
  };

  return (
    <>
      <div className="sm:col-span-2 border-t border-slate-200 pt-6 dark:border-slate-700">
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.previousWorkEducationSection}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
          {t.fields.previousWorkEducationNote}
        </p>
        <FormReassuranceBanner className="mt-3">{t.reassurance.workEducation}</FormReassuranceBanner>
      </div>

      <RadioYesNoField
        id="previouslyEmployed"
        label={t.fields.previouslyEmployed}
        value={data.previouslyEmployed}
        onChange={(v) => {
          onChange("previouslyEmployed", v);
          if (v === "no") onPreviousEmployersChange([emptyPreviousEmployer()]);
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.previouslyEmployed === "yes" ? (
        <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.previousEmployerListSection}
          </p>
          {data.previousEmployers.map((emp, index) => (
            <div
              key={index}
              className="space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                  {t.fields.previousEmployerTitle}
                  {data.previousEmployers.length > 1 ? ` ${index + 1}` : ""}
                </p>
                {data.previousEmployers.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      onPreviousEmployersChange(data.previousEmployers.filter((_, i) => i !== index))
                    }
                    className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                  >
                    {t.fields.previousEmployerRemove}
                  </button>
                ) : null}
              </div>

              <FormField
                id={`prevEmpName-${index}`}
                label={t.fields.previousEmployerName}
                value={emp.employerName}
                onChange={(v) => updateEmployer(index, { employerName: v })}
                required
              />
              <FormField
                id={`prevEmpStreet1-${index}`}
                label={t.fields.employerStreet1}
                value={emp.street1}
                onChange={(v) => updateEmployer(index, { street1: v })}
                required
              />
              <FormField
                id={`prevEmpStreet2-${index}`}
                label={t.fields.employerStreet2}
                value={emp.street2}
                onChange={(v) => updateEmployer(index, { street2: v })}
                hint={t.fields.employerStreet2Hint}
              />
              <FormField
                id={`prevEmpCity-${index}`}
                label={t.fields.employerCity}
                value={emp.city}
                onChange={(v) => updateEmployer(index, { city: v })}
                required
              />
              <div className="space-y-2">
                <FormField
                  id={`prevEmpState-${index}`}
                  label={t.fields.employerState}
                  value={emp.state}
                  onChange={(v) => updateEmployer(index, { state: v })}
                  required={emp.stateDoesNotApply !== "yes"}
                  disabled={emp.stateDoesNotApply === "yes"}
                />
                <DnaCheckbox
                  id={`prevEmpStateDna-${index}`}
                  label={t.fields.doesNotApply}
                  checked={emp.stateDoesNotApply === "yes"}
                  onChange={(checked) =>
                    updateEmployer(index, {
                      stateDoesNotApply: checked ? "yes" : "no",
                      state: checked ? "" : emp.state,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <FormField
                  id={`prevEmpZip-${index}`}
                  label={t.fields.employerZip}
                  value={emp.zip}
                  onChange={(v) => updateEmployer(index, { zip: v })}
                  required={emp.zipDoesNotApply !== "yes"}
                  disabled={emp.zipDoesNotApply === "yes"}
                />
                <DnaCheckbox
                  id={`prevEmpZipDna-${index}`}
                  label={t.fields.doesNotApply}
                  checked={emp.zipDoesNotApply === "yes"}
                  onChange={(checked) =>
                    updateEmployer(index, {
                      zipDoesNotApply: checked ? "yes" : "no",
                      zip: checked ? "" : emp.zip,
                    })
                  }
                />
              </div>
              <FormField
                id={`prevEmpCountry-${index}`}
                label={t.fields.employerCountry}
                value={emp.country}
                onChange={(v) => updateEmployer(index, { country: v })}
                required
              />
              <FormField
                id={`prevEmpPhone-${index}`}
                label={t.fields.employerPhone}
                type="tel"
                value={emp.phone}
                onChange={(v) => updateEmployer(index, { phone: v.replace(/\D/g, "").slice(0, 15) })}
                required
              />
              <FormField
                id={`prevEmpJobTitle-${index}`}
                label={t.fields.previousJobTitle}
                value={emp.jobTitle}
                onChange={(v) => updateEmployer(index, { jobTitle: v })}
                required
              />

              <div className="space-y-2">
                <FormField
                  id={`prevEmpSupSurname-${index}`}
                  label={t.fields.supervisorSurname}
                  value={emp.supervisorSurname}
                  onChange={(v) => updateEmployer(index, { supervisorSurname: v })}
                  required={emp.supervisorSurnameDoesNotKnow !== "yes"}
                  disabled={emp.supervisorSurnameDoesNotKnow === "yes"}
                />
                <DnaCheckbox
                  id={`prevEmpSupSurnameDna-${index}`}
                  label={t.fields.parentDoesNotKnow}
                  checked={emp.supervisorSurnameDoesNotKnow === "yes"}
                  onChange={(checked) =>
                    updateEmployer(index, {
                      supervisorSurnameDoesNotKnow: checked ? "yes" : "no",
                      supervisorSurname: checked ? "" : emp.supervisorSurname,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <FormField
                  id={`prevEmpSupGiven-${index}`}
                  label={t.fields.supervisorGivenNames}
                  value={emp.supervisorGivenNames}
                  onChange={(v) => updateEmployer(index, { supervisorGivenNames: v })}
                  required={emp.supervisorGivenNamesDoesNotKnow !== "yes"}
                  disabled={emp.supervisorGivenNamesDoesNotKnow === "yes"}
                />
                <DnaCheckbox
                  id={`prevEmpSupGivenDna-${index}`}
                  label={t.fields.parentDoesNotKnow}
                  checked={emp.supervisorGivenNamesDoesNotKnow === "yes"}
                  onChange={(checked) =>
                    updateEmployer(index, {
                      supervisorGivenNamesDoesNotKnow: checked ? "yes" : "no",
                      supervisorGivenNames: checked ? "" : emp.supervisorGivenNames,
                    })
                  }
                />
              </div>

              <DateMaskField
                id={`prevEmpFrom-${index}`}
                label={t.fields.employmentDateFrom}
                value={emp.dateFrom}
                onChange={(v) => updateEmployer(index, { dateFrom: v })}
                hint={t.fields.dateFormatHint}
                required
              />
              <DateMaskField
                id={`prevEmpTo-${index}`}
                label={t.fields.employmentDateTo}
                value={emp.dateTo}
                onChange={(v) => updateEmployer(index, { dateTo: v })}
                hint={t.fields.dateFormatHint}
                required
              />
              <FormField
                id={`prevEmpDuties-${index}`}
                label={t.fields.jobDuties}
                value={emp.duties}
                onChange={(v) => updateEmployer(index, { duties: v })}
                as="textarea"
                required
              />
            </div>
          ))}
          {data.previousEmployers.length < MAX_PREVIOUS_EMPLOYERS ? (
            <button
              type="button"
              onClick={() =>
                onPreviousEmployersChange([...data.previousEmployers, emptyPreviousEmployer()])
              }
              className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 dark:border-slate-600 dark:text-slate-100"
            >
              + {t.fields.previousEmployerAdd}
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700" />

      <RadioYesNoField
        id="attendedSecondaryPlus"
        label={t.fields.attendedSecondaryPlus}
        value={data.attendedSecondaryPlus}
        onChange={(v) => {
          onChange("attendedSecondaryPlus", v);
          if (v === "no") onInstitutionsChange([emptyInstitutionAttendance()]);
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        hint={t.fields.attendedSecondaryPlusHelp}
        required
      />

      {data.attendedSecondaryPlus === "yes" ? (
        <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.fields.institutionListIntro}
          </p>
          {data.institutions.map((inst, index) => (
            <div
              key={index}
              className="space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                  {t.fields.institutionTitle}
                  {data.institutions.length > 1 ? ` ${index + 1}` : ""}
                </p>
                {data.institutions.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      onInstitutionsChange(data.institutions.filter((_, i) => i !== index))
                    }
                    className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                  >
                    {t.fields.institutionRemove}
                  </button>
                ) : null}
              </div>

              <FormField
                id={`instName-${index}`}
                label={t.fields.institutionName}
                value={inst.institutionName}
                onChange={(v) => updateInstitution(index, { institutionName: v })}
                required
              />
              <FormField
                id={`instStreet1-${index}`}
                label={t.fields.employerStreet1}
                value={inst.street1}
                onChange={(v) => updateInstitution(index, { street1: v })}
                required
              />
              <FormField
                id={`instStreet2-${index}`}
                label={t.fields.employerStreet2}
                value={inst.street2}
                onChange={(v) => updateInstitution(index, { street2: v })}
                hint={t.fields.employerStreet2Hint}
              />
              <FormField
                id={`instCity-${index}`}
                label={t.fields.employerCity}
                value={inst.city}
                onChange={(v) => updateInstitution(index, { city: v })}
                required
              />
              <div className="space-y-2">
                <FormField
                  id={`instState-${index}`}
                  label={t.fields.employerState}
                  value={inst.state}
                  onChange={(v) => updateInstitution(index, { state: v })}
                  required={inst.stateDoesNotApply !== "yes"}
                  disabled={inst.stateDoesNotApply === "yes"}
                />
                <DnaCheckbox
                  id={`instStateDna-${index}`}
                  label={t.fields.doesNotApply}
                  checked={inst.stateDoesNotApply === "yes"}
                  onChange={(checked) =>
                    updateInstitution(index, {
                      stateDoesNotApply: checked ? "yes" : "no",
                      state: checked ? "" : inst.state,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <FormField
                  id={`instZip-${index}`}
                  label={t.fields.employerZip}
                  value={inst.zip}
                  onChange={(v) => updateInstitution(index, { zip: v })}
                  required={inst.zipDoesNotApply !== "yes"}
                  disabled={inst.zipDoesNotApply === "yes"}
                />
                <DnaCheckbox
                  id={`instZipDna-${index}`}
                  label={t.fields.doesNotApply}
                  checked={inst.zipDoesNotApply === "yes"}
                  onChange={(checked) =>
                    updateInstitution(index, {
                      zipDoesNotApply: checked ? "yes" : "no",
                      zip: checked ? "" : inst.zip,
                    })
                  }
                />
              </div>
              <FormField
                id={`instCountry-${index}`}
                label={t.fields.employerCountry}
                value={inst.country}
                onChange={(v) => updateInstitution(index, { country: v })}
                required
              />
              <FormField
                id={`instCourse-${index}`}
                label={t.fields.courseOfStudy}
                value={inst.courseOfStudy}
                onChange={(v) => updateInstitution(index, { courseOfStudy: v })}
                required
              />
              <DateMaskField
                id={`instFrom-${index}`}
                label={t.fields.attendanceDateFrom}
                value={inst.dateFrom}
                onChange={(v) => updateInstitution(index, { dateFrom: v })}
                hint={t.fields.dateFormatHint}
                required
              />
              <DateMaskField
                id={`instTo-${index}`}
                label={t.fields.attendanceDateTo}
                value={inst.dateTo}
                onChange={(v) => updateInstitution(index, { dateTo: v })}
                hint={t.fields.dateFormatHint}
                required
              />
            </div>
          ))}
          {data.institutions.length < MAX_INSTITUTIONS ? (
            <button
              type="button"
              onClick={() =>
                onInstitutionsChange([...data.institutions, emptyInstitutionAttendance()])
              }
              className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 dark:border-slate-600 dark:text-slate-100"
            >
              + {t.fields.institutionAdd}
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
