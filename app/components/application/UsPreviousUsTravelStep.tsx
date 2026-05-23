"use client";

import { useMemo } from "react";
import { MAX_US_VISITS } from "@/lib/application-form/us-visit";
import type { UsVisitEntry } from "@/lib/application-form/us-visit";
import type { PreviousUsTravelInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { RadioYesNoField } from "./RadioYesNoField";

type Props = {
  data: PreviousUsTravelInfo;
  onChange: <K extends keyof PreviousUsTravelInfo>(key: K, value: PreviousUsTravelInfo[K]) => void;
  onVisitsChange: (visits: UsVisitEntry[]) => void;
  t: ApplicationFormCopy;
};

function clearBeenInUsFields(onChange: Props["onChange"], onVisitsChange: Props["onVisitsChange"]) {
  onVisitsChange([{ dateArrived: "", lengthOfStay: "", lengthOfStayUnit: "D" }]);
  onChange("usDriversLicense", "");
}

function clearVisaFields(onChange: Props["onChange"]) {
  onChange("lastVisaIssueDate", "");
  onChange("visaNumber", "");
  onChange("visaNumberUnknown", "");
  onChange("applyingSameVisaType", "");
  onChange("applyingSameCountryLocation", "");
  onChange("tenPrinted", "");
  onChange("visaLostOrStolen", "");
  onChange("visaLostOrStolenYear", "");
  onChange("visaLostOrStolenExplain", "");
  onChange("visaCancelledOrRevoked", "");
  onChange("visaCancelledOrRevokedExplain", "");
}

export function UsPreviousUsTravelStep({ data, onChange, onVisitsChange, t }: Props) {
  const dateHint = t.fields.dateFormatHint;

  const stayUnitOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "D", label: t.options.stayUnitDays },
      { value: "W", label: t.options.stayUnitWeeks },
      { value: "M", label: t.options.stayUnitMonths },
      { value: "Y", label: t.options.stayUnitYears },
    ],
    [t],
  );

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <p className="sm:col-span-2 text-sm text-slate-600 dark:text-slate-400">
        {t.fields.previousUsTravelIntro}
      </p>

      <FormReassuranceBanner className="sm:col-span-2">
        {t.reassurance.previousUsTravel}
      </FormReassuranceBanner>

      <RadioYesNoField
        id="everBeenInUs"
        label={t.fields.everBeenInUs}
        value={data.everBeenInUs}
        onChange={(v) => {
          onChange("everBeenInUs", v);
          if (v === "no") clearBeenInUsFields(onChange, onVisitsChange);
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.everBeenInUs === "yes" ? (
        <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.usVisitsSection}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500">{t.fields.usVisitsSectionHint}</p>
          {data.usVisits.map((visit, index) => (
            <div
              key={index}
              className="space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                  {t.fields.usVisitTitle}
                  {data.usVisits.length > 1 ? ` ${index + 1}` : ""}
                </p>
                {data.usVisits.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => onVisitsChange(data.usVisits.filter((_, i) => i !== index))}
                    className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                  >
                    {t.fields.usVisitRemove}
                  </button>
                ) : null}
              </div>
              <DateMaskField
                id={`usVisitDateArrived-${index}`}
                label={t.fields.usVisitDateArrived}
                value={visit.dateArrived}
                onChange={(v) => {
                  const next = [...data.usVisits];
                  next[index] = { ...next[index], dateArrived: v };
                  onVisitsChange(next);
                }}
                hint={dateHint}
                required
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <FormField
                  id={`usVisitLengthOfStay-${index}`}
                  label={t.fields.usVisitLengthOfStay}
                  value={visit.lengthOfStay}
                  onChange={(v) => {
                    const next = [...data.usVisits];
                    next[index] = { ...next[index], lengthOfStay: v.replace(/\D/g, "").slice(0, 3) };
                    onVisitsChange(next);
                  }}
                  inputMode="numeric"
                  maxLength={3}
                  required
                />
                <FormField
                  id={`usVisitLengthOfStayUnit-${index}`}
                  label={t.fields.usVisitLengthOfStayUnit}
                  value={visit.lengthOfStayUnit}
                  onChange={(v) => {
                    const next = [...data.usVisits];
                    next[index] = { ...next[index], lengthOfStayUnit: v };
                    onVisitsChange(next);
                  }}
                  as="select"
                  options={stayUnitOptions}
                  required
                />
              </div>
            </div>
          ))}
          {data.usVisits.length < MAX_US_VISITS ? (
            <button
              type="button"
              onClick={() =>
                onVisitsChange([
                  ...data.usVisits,
                  { dateArrived: "", lengthOfStay: "", lengthOfStayUnit: "D" },
                ])
              }
              className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 dark:border-slate-600 dark:text-slate-100"
            >
              + {t.fields.usVisitAdd}
            </button>
          ) : null}

          <RadioYesNoField
            id="usDriversLicense"
            label={t.fields.usDriversLicense}
            value={data.usDriversLicense}
            onChange={(v) => onChange("usDriversLicense", v)}
            yesLabel={t.options.yes}
            noLabel={t.options.no}
            required
          />
        </div>
      ) : null}

      <div className="sm:col-span-2 border-t border-slate-200 pt-2 dark:border-slate-700" />

      <RadioYesNoField
        id="everIssuedUsVisa"
        label={t.fields.everIssuedUsVisa}
        value={data.everIssuedUsVisa}
        onChange={(v) => {
          onChange("everIssuedUsVisa", v);
          if (v === "no") clearVisaFields(onChange);
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.everIssuedUsVisa === "yes" ? (
        <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.previousUsVisasSection}
          </p>
          <DateMaskField
            id="lastVisaIssueDate"
            label={t.fields.lastVisaIssueDate}
            value={data.lastVisaIssueDate}
            onChange={(v) => onChange("lastVisaIssueDate", v)}
            hint={dateHint}
            required
          />
          <div className="space-y-2">
            <FormField
              id="visaNumber"
              label={t.fields.visaNumber}
              value={data.visaNumber}
              onChange={(v) => onChange("visaNumber", v)}
              required={data.visaNumberUnknown !== "yes"}
            />
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={data.visaNumberUnknown === "yes"}
                onChange={(e) => {
                  onChange("visaNumberUnknown", e.target.checked ? "yes" : "no");
                  if (e.target.checked) onChange("visaNumber", "");
                }}
                className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600"
              />
              {t.fields.visaNumberUnknown}
            </label>
          </div>
          <RadioYesNoField
            id="applyingSameVisaType"
            label={t.fields.applyingSameVisaType}
            value={data.applyingSameVisaType}
            onChange={(v) => onChange("applyingSameVisaType", v)}
            yesLabel={t.options.yes}
            noLabel={t.options.no}
            required
          />
          <RadioYesNoField
            id="applyingSameCountryLocation"
            label={t.fields.applyingSameCountryLocation}
            value={data.applyingSameCountryLocation}
            onChange={(v) => onChange("applyingSameCountryLocation", v)}
            yesLabel={t.options.yes}
            noLabel={t.options.no}
            required
          />
          <RadioYesNoField
            id="tenPrinted"
            label={t.fields.tenPrinted}
            value={data.tenPrinted}
            onChange={(v) => onChange("tenPrinted", v)}
            yesLabel={t.options.yes}
            noLabel={t.options.no}
            required
          />
          <RadioYesNoField
            id="visaLostOrStolen"
            label={t.fields.visaLostOrStolen}
            value={data.visaLostOrStolen}
            onChange={(v) => {
              onChange("visaLostOrStolen", v);
              if (v === "no") {
                onChange("visaLostOrStolenYear", "");
                onChange("visaLostOrStolenExplain", "");
              }
            }}
            yesLabel={t.options.yes}
            noLabel={t.options.no}
            required
          />
          {data.visaLostOrStolen === "yes" ? (
            <div className="space-y-3 border-l-2 border-slate-200 pl-4 dark:border-slate-600">
              <FormField
                id="visaLostOrStolenYear"
                label={t.fields.visaLostOrStolenYear}
                value={data.visaLostOrStolenYear}
                onChange={(v) => onChange("visaLostOrStolenYear", v.replace(/\D/g, "").slice(0, 4))}
                inputMode="numeric"
                maxLength={4}
                required
              />
              <FormField
                id="visaLostOrStolenExplain"
                label={t.fields.visaLostOrStolenExplain}
                value={data.visaLostOrStolenExplain}
                onChange={(v) => onChange("visaLostOrStolenExplain", v)}
                as="textarea"
                required
              />
            </div>
          ) : null}
          <RadioYesNoField
            id="visaCancelledOrRevoked"
            label={t.fields.visaCancelledOrRevoked}
            value={data.visaCancelledOrRevoked}
            onChange={(v) => {
              onChange("visaCancelledOrRevoked", v);
              if (v === "no") onChange("visaCancelledOrRevokedExplain", "");
            }}
            yesLabel={t.options.yes}
            noLabel={t.options.no}
            required
          />
          {data.visaCancelledOrRevoked === "yes" ? (
            <div className="border-l-2 border-slate-200 pl-4 dark:border-slate-600">
              <FormField
                id="visaCancelledOrRevokedExplain"
                label={t.fields.visaCancelledOrRevokedExplain}
                value={data.visaCancelledOrRevokedExplain}
                onChange={(v) => onChange("visaCancelledOrRevokedExplain", v)}
                as="textarea"
                required
              />
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="sm:col-span-2 border-t border-slate-200 pt-2 dark:border-slate-700" />

      <RadioYesNoField
        id="everRefused"
        label={t.fields.everRefused}
        value={data.everRefused}
        onChange={(v) => {
          onChange("everRefused", v);
          if (v === "no") onChange("refusedExplain", "");
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.everRefused === "yes" ? (
        <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <FormField
            id="refusedExplain"
            label={t.fields.refusedExplain}
            value={data.refusedExplain}
            onChange={(v) => onChange("refusedExplain", v)}
            as="textarea"
            required
          />
        </div>
      ) : null}

      <RadioYesNoField
        id="immigrantPetition"
        label={t.fields.immigrantPetition}
        value={data.immigrantPetition}
        onChange={(v) => {
          onChange("immigrantPetition", v);
          if (v === "no") onChange("immigrantPetitionExplain", "");
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.immigrantPetition === "yes" ? (
        <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <FormField
            id="immigrantPetitionExplain"
            label={t.fields.immigrantPetitionExplain}
            value={data.immigrantPetitionExplain}
            onChange={(v) => onChange("immigrantPetitionExplain", v)}
            as="textarea"
            required
          />
        </div>
      ) : null}
    </div>
  );
}
