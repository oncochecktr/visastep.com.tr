"use client";

import { useMemo } from "react";
import { US_STATES } from "@/lib/application-form/us-states";
import type { TravelInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { RadioYesNoField } from "./RadioYesNoField";

type Props = {
  travel: TravelInfo;
  onChange: <K extends keyof TravelInfo>(key: K, value: TravelInfo[K]) => void;
  onVisitLocationsChange: (locations: string[]) => void;
  t: ApplicationFormCopy;
};

export function UsTravelStep({ travel, onChange, onVisitLocationsChange, t }: Props) {
  const hasPlans = travel.specificTravelPlans === "yes";
  const noPlans = travel.specificTravelPlans === "no";
  const dateHint = t.fields.dateFormatHint;

  const stayUnitOptions = useMemo(
    () => [
      { value: "D", label: t.options.stayUnitDays },
      { value: "W", label: t.options.stayUnitWeeks },
      { value: "M", label: t.options.stayUnitMonths },
      { value: "Y", label: t.options.stayUnitYears },
    ],
    [t],
  );

  const stateOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      ...US_STATES.map((s) => ({ value: s.value, label: s.label })),
    ],
    [t],
  );

  const tripPayerOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "S", label: t.options.tripPayerSelf },
      { value: "O", label: t.options.tripPayerOtherPerson },
      { value: "P", label: t.options.tripPayerEmployer },
      { value: "U", label: t.options.tripPayerUsPerson },
      { value: "C", label: t.options.tripPayerOtherCompany },
      { value: "D", label: t.options.tripPayerOther },
    ],
    [t],
  );

  const payerRelationshipOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "P", label: t.options.payerRelParent },
      { value: "S", label: t.options.payerRelSpouse },
      { value: "C", label: t.options.payerRelChild },
      { value: "R", label: t.options.payerRelOtherRelative },
      { value: "F", label: t.options.payerRelFriend },
      { value: "O", label: t.options.payerRelOther },
    ],
    [t],
  );

  const clearTripPayerOther = () => {
    onChange("tripPayerOtherSurname", "");
    onChange("tripPayerOtherGivenNames", "");
    onChange("tripPayerOtherPhone", "");
    onChange("tripPayerOtherEmail", "");
    onChange("tripPayerOtherEmailDoesNotApply", "");
    onChange("tripPayerOtherRelationship", "");
    onChange("tripPayerAddressSameAsHome", "");
  };

  const handleTripPayerChange = (value: string) => {
    onChange("tripPayer", value);
    if (value !== "O") clearTripPayerOther();
  };

  const handlePlansChange = (value: string) => {
    onChange("specificTravelPlans", value);
    if (value === "yes") {
      onChange("arrivalDate", "");
      onChange("lengthOfStay", "");
      onChange("usStayStreet1", "");
      onChange("usStayStreet2", "");
      onChange("usStayCity", "");
      onChange("usStayState", "");
      onChange("usStayZip", "");
    } else if (value === "no") {
      onChange("itineraryArrivalDate", "");
      onChange("itineraryArrivalFlight", "");
      onChange("itineraryArrivalCity", "");
      onChange("itineraryDepartureDate", "");
      onChange("itineraryDepartureFlight", "");
      onChange("itineraryDepartureCity", "");
      onVisitLocationsChange([""]);
    }
  };

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <FormReassuranceBanner className="sm:col-span-2">{t.reassurance.travel}</FormReassuranceBanner>

      <RadioYesNoField
        id="specificTravelPlans"
        label={t.fields.specificTravelPlans}
        value={travel.specificTravelPlans}
        onChange={handlePlansChange}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {hasPlans ? (
        <div className="sm:col-span-2 space-y-4 border-l-2 border-sky-200 pl-4 dark:border-sky-800">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.itinerarySection}
          </p>

          <DateMaskField
            id="itineraryArrivalDate"
            label={t.fields.itineraryArrivalDate}
            value={travel.itineraryArrivalDate}
            onChange={(v) => onChange("itineraryArrivalDate", v)}
            hint={dateHint}
            required
          />
          <FormField
            id="itineraryArrivalFlight"
            label={t.fields.itineraryArrivalFlight}
            value={travel.itineraryArrivalFlight}
            onChange={(v) => onChange("itineraryArrivalFlight", v)}
          />
          <FormField
            id="itineraryArrivalCity"
            label={t.fields.itineraryArrivalCity}
            value={travel.itineraryArrivalCity}
            onChange={(v) => onChange("itineraryArrivalCity", v)}
            required
          />

          <DateMaskField
            id="itineraryDepartureDate"
            label={t.fields.itineraryDepartureDate}
            value={travel.itineraryDepartureDate}
            onChange={(v) => onChange("itineraryDepartureDate", v)}
            hint={dateHint}
            required
          />
          <FormField
            id="itineraryDepartureFlight"
            label={t.fields.itineraryDepartureFlight}
            value={travel.itineraryDepartureFlight}
            onChange={(v) => onChange("itineraryDepartureFlight", v)}
          />
          <FormField
            id="itineraryDepartureCity"
            label={t.fields.itineraryDepartureCity}
            value={travel.itineraryDepartureCity}
            onChange={(v) => onChange("itineraryDepartureCity", v)}
            required
          />

          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.visitLocationsSection}
          </p>
          {travel.visitLocations.map((loc, index) => (
            <div
              key={index}
              className="flex flex-col gap-2 rounded-md border border-slate-200 bg-white p-3 dark:border-slate-600 dark:bg-slate-900"
            >
              <FormField
                id={`visitLocation-${index}`}
                label={`${t.fields.visitLocation} ${travel.visitLocations.length > 1 ? index + 1 : ""}`}
                value={loc}
                onChange={(v) => {
                  const next = [...travel.visitLocations];
                  next[index] = v;
                  onVisitLocationsChange(next);
                }}
                required={index === 0}
              />
              {travel.visitLocations.length > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    onVisitLocationsChange(travel.visitLocations.filter((_, i) => i !== index))
                  }
                  className="self-start text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                >
                  {t.fields.visitLocationRemove}
                </button>
              ) : null}
            </div>
          ))}
          <button
            type="button"
            onClick={() => onVisitLocationsChange([...travel.visitLocations, ""])}
            className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 dark:border-slate-600 dark:text-slate-100"
          >
            + {t.fields.visitLocationAdd}
          </button>
        </div>
      ) : null}

      {noPlans ? (
        <>
          <DateMaskField
            id="arrivalDate"
            label={t.fields.arrivalDateUs}
            value={travel.arrivalDate}
            onChange={(v) => onChange("arrivalDate", v)}
            hint={dateHint}
            required
          />
          <FormField
            id="lengthOfStay"
            label={t.fields.lengthOfStay}
            value={travel.lengthOfStay}
            onChange={(v) => onChange("lengthOfStay", v.replace(/\D/g, "").slice(0, 3))}
            inputMode="numeric"
            required
          />
          <FormField
            id="lengthOfStayUnit"
            label={t.fields.lengthOfStayUnit}
            value={travel.lengthOfStayUnit}
            onChange={(v) => onChange("lengthOfStayUnit", v)}
            as="select"
            options={stayUnitOptions}
            required
          />
          <p className="sm:col-span-2 text-xs text-slate-500 dark:text-slate-400">
            {t.fields.arrivalPlansHelp}
          </p>

          <p className="sm:col-span-2 border-t border-slate-200 pt-4 text-sm font-semibold text-navy-900 dark:border-slate-700 dark:text-slate-100">
            {t.fields.usStaySection}
          </p>
          <div className="sm:col-span-2">
            <FormField
              id="usStayStreet1"
              label={t.fields.usStayStreet1}
              value={travel.usStayStreet1}
              onChange={(v) => onChange("usStayStreet1", v)}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <FormField
              id="usStayStreet2"
              label={t.fields.usStayStreet2}
              value={travel.usStayStreet2}
              onChange={(v) => onChange("usStayStreet2", v)}
              hint={t.fields.usStayStreet2Hint}
            />
          </div>
          <FormField
            id="usStayCity"
            label={t.fields.usStayCity}
            value={travel.usStayCity}
            onChange={(v) => onChange("usStayCity", v)}
            required
          />
          <FormField
            id="usStayState"
            label={t.fields.usStayState}
            value={travel.usStayState}
            onChange={(v) => onChange("usStayState", v)}
            as="select"
            options={stateOptions}
            required
          />
          <div className="sm:col-span-2">
            <FormField
              id="usStayZip"
              label={t.fields.usStayZip}
              value={travel.usStayZip}
              onChange={(v) => onChange("usStayZip", v)}
              hint={t.fields.usStayZipHint}
            />
          </div>
        </>
      ) : null}

      {travel.specificTravelPlans ? (
        <div className="sm:col-span-2 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-700">
          <FormField
            id="tripPayer"
            label={t.fields.tripPayer}
            value={travel.tripPayer}
            onChange={handleTripPayerChange}
            as="select"
            options={tripPayerOptions}
            required
          />

          {travel.tripPayer === "O" ? (
            <div className="space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
              <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                {t.fields.tripPayerOtherSection}
              </p>
              <FormField
                id="tripPayerOtherSurname"
                label={t.fields.tripPayerOtherSurname}
                value={travel.tripPayerOtherSurname}
                onChange={(v) => onChange("tripPayerOtherSurname", v)}
                hint={t.fields.tripPayerOtherSurnameHint}
                required
              />
              <FormField
                id="tripPayerOtherGivenNames"
                label={t.fields.tripPayerOtherGivenNames}
                value={travel.tripPayerOtherGivenNames}
                onChange={(v) => onChange("tripPayerOtherGivenNames", v)}
                hint={t.fields.tripPayerOtherGivenNamesHint}
                required
              />
              <FormField
                id="tripPayerOtherPhone"
                label={t.fields.tripPayerOtherPhone}
                type="tel"
                value={travel.tripPayerOtherPhone}
                onChange={(v) => onChange("tripPayerOtherPhone", v)}
                required
              />
              <div className="space-y-2">
                <FormField
                  id="tripPayerOtherEmail"
                  label={t.fields.tripPayerOtherEmail}
                  type="email"
                  value={travel.tripPayerOtherEmail}
                  onChange={(v) => onChange("tripPayerOtherEmail", v)}
                  required={travel.tripPayerOtherEmailDoesNotApply !== "yes"}
                />
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={travel.tripPayerOtherEmailDoesNotApply === "yes"}
                    onChange={(e) => {
                      onChange("tripPayerOtherEmailDoesNotApply", e.target.checked ? "yes" : "no");
                      if (e.target.checked) onChange("tripPayerOtherEmail", "");
                    }}
                    className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600 dark:bg-slate-900"
                  />
                  {t.fields.tripPayerOtherEmailDoesNotApply}
                </label>
              </div>
              <FormField
                id="tripPayerOtherRelationship"
                label={t.fields.tripPayerOtherRelationship}
                value={travel.tripPayerOtherRelationship}
                onChange={(v) => onChange("tripPayerOtherRelationship", v)}
                as="select"
                options={payerRelationshipOptions}
                required
              />
              <RadioYesNoField
                id="tripPayerAddressSameAsHome"
                label={t.fields.tripPayerAddressSameAsHome}
                value={travel.tripPayerAddressSameAsHome}
                onChange={(v) => onChange("tripPayerAddressSameAsHome", v)}
                yesLabel={t.options.yes}
                noLabel={t.options.no}
                required
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
