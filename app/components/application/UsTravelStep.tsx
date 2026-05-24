"use client";

import { useMemo } from "react";
import { US_STATES } from "@/lib/application-form/us-states";
import type { TravelInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import {
  isUsCrewVisaPurpose,
  isUsFmVisaPurpose,
  isUsStudentVisaPurpose,
} from "@/lib/locales/us-visa-purposes";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";
import { FormReassuranceBanner } from "./FormReassuranceBanner";
import { RadioYesNoField } from "./RadioYesNoField";
import {
  formCheckboxClassName,
  formDashedButtonClassName,
  formPanelInsetClassName,
} from "./form-control-styles";

type PurposeOption = { value: string; label: string };

type Props = {
  travel: TravelInfo;
  onChange: <K extends keyof TravelInfo>(key: K, value: TravelInfo[K]) => void;
  onVisitLocationsChange: (locations: string[]) => void;
  onUsVisaPurposeKeyChange: (value: string) => void;
  usVisaPurposeOptions: PurposeOption[];
  t: ApplicationFormCopy;
};

export function UsTravelStep({
  travel,
  onChange,
  onVisitLocationsChange,
  onUsVisaPurposeKeyChange,
  usVisaPurposeOptions,
  t,
}: Props) {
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

  const clearTripPayerAddress = () => {
    onChange("tripPayerAddressStreet1", "");
    onChange("tripPayerAddressStreet2", "");
    onChange("tripPayerAddressCity", "");
    onChange("tripPayerAddressState", "");
    onChange("tripPayerAddressStateDoesNotApply", "");
    onChange("tripPayerAddressPostalCode", "");
    onChange("tripPayerAddressPostalDoesNotApply", "");
    onChange("tripPayerAddressCountry", "");
  };

  const clearTripPayerOther = () => {
    onChange("tripPayerOtherSurname", "");
    onChange("tripPayerOtherGivenNames", "");
    onChange("tripPayerOtherPhone", "");
    onChange("tripPayerOtherEmail", "");
    onChange("tripPayerOtherEmailDoesNotApply", "");
    onChange("tripPayerOtherRelationship", "");
    onChange("tripPayerAddressSameAsHome", "");
    clearTripPayerAddress();
  };

  const handleTripPayerAddressSameAsHomeChange = (value: string) => {
    onChange("tripPayerAddressSameAsHome", value);
    if (value === "yes") clearTripPayerAddress();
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

  const purposeSelectOptions = useMemo(
    () => [{ value: "", label: t.options.select }, ...usVisaPurposeOptions],
    [t.options.select, usVisaPurposeOptions],
  );

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <FormReassuranceBanner className="sm:col-span-2">{t.reassurance.travel}</FormReassuranceBanner>

      <div className="sm:col-span-2">
        <FormField
          id="usVisaPurposeKey"
          label={t.fields.usVisaTravelPurpose}
          value={travel.usVisaPurposeKey}
          onChange={onUsVisaPurposeKeyChange}
          as="select"
          options={purposeSelectOptions}
          hint={t.fields.usVisaPurposeChangeHint}
          required
        />
      </div>
      {isUsCrewVisaPurpose(travel.usVisaPurposeKey) ? (
        <p className="sm:col-span-2 text-sm text-amber-800 dark:text-amber-200">
          {t.fields.usVisaPurposeCrewStepHint}
        </p>
      ) : null}
      {isUsStudentVisaPurpose(travel.usVisaPurposeKey) ? (
        <p className="sm:col-span-2 text-sm text-sky-800 dark:text-sky-200">
          {travel.usVisaPurposeKey === "J1"
            ? t.fields.usVisaPurposeJ1StepHint
            : t.fields.usVisaPurposeFmStepHint}
        </p>
      ) : null}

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
              className={`flex flex-col gap-2 ${formPanelInsetClassName}`}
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
            className={formDashedButtonClassName}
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
                    className={formCheckboxClassName}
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
                onChange={handleTripPayerAddressSameAsHomeChange}
                yesLabel={t.options.yes}
                noLabel={t.options.no}
                required
              />
              {travel.tripPayerAddressSameAsHome === "no" ? (
                <div className={`space-y-4 ${formPanelInsetClassName}`}>
                  <p className="text-sm font-medium text-navy-900 dark:text-slate-100">
                    {t.fields.tripPayerAddressSection}
                  </p>
                  <FormField
                    id="tripPayerAddressStreet1"
                    label={t.fields.tripPayerAddressStreet1}
                    value={travel.tripPayerAddressStreet1}
                    onChange={(v) => onChange("tripPayerAddressStreet1", v)}
                    required
                  />
                  <FormField
                    id="tripPayerAddressStreet2"
                    label={t.fields.tripPayerAddressStreet2}
                    value={travel.tripPayerAddressStreet2}
                    onChange={(v) => onChange("tripPayerAddressStreet2", v)}
                    hint={t.fields.tripPayerAddressStreet2Hint}
                  />
                  <FormField
                    id="tripPayerAddressCity"
                    label={t.fields.tripPayerAddressCity}
                    value={travel.tripPayerAddressCity}
                    onChange={(v) => onChange("tripPayerAddressCity", v)}
                    required
                  />
                  <div className="space-y-2">
                    <FormField
                      id="tripPayerAddressState"
                      label={t.fields.tripPayerAddressState}
                      value={travel.tripPayerAddressState}
                      onChange={(v) => onChange("tripPayerAddressState", v)}
                      required={travel.tripPayerAddressStateDoesNotApply !== "yes"}
                      disabled={travel.tripPayerAddressStateDoesNotApply === "yes"}
                    />
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={travel.tripPayerAddressStateDoesNotApply === "yes"}
                        onChange={(e) => {
                          onChange("tripPayerAddressStateDoesNotApply", e.target.checked ? "yes" : "no");
                          if (e.target.checked) onChange("tripPayerAddressState", "");
                        }}
                        className={formCheckboxClassName}
                      />
                      {t.fields.tripPayerAddressStateDoesNotApply}
                    </label>
                  </div>
                  <div className="space-y-2">
                    <FormField
                      id="tripPayerAddressPostalCode"
                      label={t.fields.tripPayerAddressPostalCode}
                      value={travel.tripPayerAddressPostalCode}
                      onChange={(v) => onChange("tripPayerAddressPostalCode", v)}
                      required={travel.tripPayerAddressPostalDoesNotApply !== "yes"}
                      disabled={travel.tripPayerAddressPostalDoesNotApply === "yes"}
                    />
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={travel.tripPayerAddressPostalDoesNotApply === "yes"}
                        onChange={(e) => {
                          onChange("tripPayerAddressPostalDoesNotApply", e.target.checked ? "yes" : "no");
                          if (e.target.checked) onChange("tripPayerAddressPostalCode", "");
                        }}
                        className={formCheckboxClassName}
                      />
                      {t.fields.tripPayerAddressPostalDoesNotApply}
                    </label>
                  </div>
                  <FormField
                    id="tripPayerAddressCountry"
                    label={t.fields.tripPayerAddressCountry}
                    value={travel.tripPayerAddressCountry}
                    onChange={(v) => onChange("tripPayerAddressCountry", v)}
                    required
                  />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
