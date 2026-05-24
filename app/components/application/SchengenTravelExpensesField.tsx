"use client";

import {
  hasSubsistenceMean,
  SCHENGEN_SUBSISTENCE_MEAN_KEYS,
  type SchengenSubsistenceMeanKey,
} from "@/lib/application-form/schengen-subsistence-means";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { FormField } from "./FormField";
import { formHintClassName } from "./form-control-styles";
import { RadioGroup } from "./RadioControl";

type Props = {
  travelExpensesCoveredBy: string;
  travelExpensesSponsorDetails: string;
  subsistenceMeans: string;
  subsistenceMeansOther: string;
  onChange: (
    key: "travelExpensesCoveredBy" | "travelExpensesSponsorDetails" | "subsistenceMeansOther",
    value: string,
  ) => void;
  onToggleSubsistenceMean: (key: SchengenSubsistenceMeanKey, checked: boolean) => void;
  t: ApplicationFormCopy;
};

const SUBSISTENCE_LABEL_KEY: Record<
  SchengenSubsistenceMeanKey,
  keyof ApplicationFormCopy["options"]
> = {
  indicated_30_31: "schengenSubsistenceIndicated3031",
  cash: "schengenSubsistenceCash",
  travellers_cheques: "schengenSubsistenceTravellersCheques",
  credit_card: "schengenSubsistenceCreditCard",
  prepaid_accommodation: "schengenSubsistencePrepaidAccommodation",
  prepaid_transport: "schengenSubsistencePrepaidTransport",
  accommodation_provided: "schengenSubsistenceAccommodationProvided",
  all_expenses_covered: "schengenSubsistenceAllExpensesCovered",
  other: "schengenSubsistenceOther",
};

export function SchengenTravelExpensesField({
  travelExpensesCoveredBy,
  travelExpensesSponsorDetails,
  subsistenceMeans,
  subsistenceMeansOther,
  onChange,
  onToggleSubsistenceMean,
  t,
}: Props) {
  return (
    <>
      <fieldset className="min-w-0 sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700">
        <legend className="block break-words text-sm font-medium text-slate-700 dark:text-slate-300">
          {t.fields.schengenTravelExpensesSection}
          <span className="text-red-500"> *</span>
        </legend>
        <RadioGroup
          name="travelExpensesCoveredBy"
          value={travelExpensesCoveredBy}
          onChange={(v) => onChange("travelExpensesCoveredBy", v)}
          className="mt-3 flex flex-wrap gap-1 sm:gap-2"
          options={[
            { value: "self", label: t.options.schengenExpensesCoveredBySelf },
            { value: "sponsor", label: t.options.schengenExpensesCoveredBySponsor },
          ]}
        />
      </fieldset>
      {travelExpensesCoveredBy === "sponsor" ? (
        <div className="sm:col-span-2">
          <FormField
            id="travelExpensesSponsorDetails"
            label={t.fields.schengenExpensesSponsorDetails}
            value={travelExpensesSponsorDetails}
            onChange={(v) => onChange("travelExpensesSponsorDetails", v)}
            hint={t.guided.fieldHints.expensesSponsor}
            required
          />
        </div>
      ) : null}
      <fieldset className="min-w-0 sm:col-span-2">
        <legend className="block break-words text-sm font-medium text-slate-700 dark:text-slate-300">
          {t.fields.schengenSubsistenceSection}
          <span className="text-red-500"> *</span>
        </legend>
        <p className={formHintClassName}>{t.guided.fieldHints.subsistenceMeans}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {SCHENGEN_SUBSISTENCE_MEAN_KEYS.map((key) => (
            <label
              key={key}
              className="inline-flex cursor-pointer items-start gap-2 text-sm text-slate-800 dark:text-slate-200"
            >
              <input
                type="checkbox"
                checked={hasSubsistenceMean(subsistenceMeans, key)}
                onChange={(e) => onToggleSubsistenceMean(key, e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600 dark:bg-slate-900"
              />
              <span>{t.options[SUBSISTENCE_LABEL_KEY[key]]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {hasSubsistenceMean(subsistenceMeans, "other") ? (
        <div className="sm:col-span-2">
          <FormField
            id="subsistenceMeansOther"
            label={t.fields.schengenSubsistenceOtherDetails}
            value={subsistenceMeansOther}
            onChange={(v) => onChange("subsistenceMeansOther", v)}
            required
          />
        </div>
      ) : null}
    </>
  );
}
