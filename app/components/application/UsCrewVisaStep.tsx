"use client";

import {
  emptyCrewAgencyFields,
  emptyCrewVesselFields,
  type CrewVisaInfo,
} from "@/lib/application-form/crew-visa-info";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { FormField } from "./FormField";
import { RadioYesNoField } from "./RadioYesNoField";
import {
  formCheckboxClassName,
  formPanelClassName,
  formPanelInsetClassName,
} from "./form-control-styles";

type Props = {
  data: CrewVisaInfo;
  onChange: <K extends keyof CrewVisaInfo>(key: K, value: CrewVisaInfo[K]) => void;
  t: ApplicationFormCopy;
};

export function UsCrewVisaStep({ data, onChange, t }: Props) {
  const showAgency = data.usedRecruitingAgency === "yes";
  const showVessel = data.servingSeagoingVessel === "yes";

  const clearAgency = () => {
    const cleared = emptyCrewAgencyFields();
    for (const [key, val] of Object.entries(cleared)) {
      onChange(key as keyof CrewVisaInfo, val);
    }
  };

  const clearVessel = () => {
    const cleared = emptyCrewVesselFields();
    for (const [key, val] of Object.entries(cleared)) {
      onChange(key as keyof CrewVisaInfo, val);
    }
  };

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <div
        className="sm:col-span-2 rounded-md border border-amber-200 bg-amber-50/90 px-4 py-3 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"
        role="note"
      >
        <p className="font-medium">{t.fields.crewVisaNoteTitle}</p>
        <p className="mt-1 text-amber-900/90 dark:text-amber-200/90">{t.fields.crewVisaNote}</p>
      </div>

      <div className={`sm:col-span-2 space-y-4 ${formPanelClassName}`}>
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.crewVisaCrewSection}
        </p>
        <FormField
          id="crewJobTitle"
          label={t.fields.crewJobTitle}
          value={data.jobTitle}
          onChange={(v) => onChange("jobTitle", v)}
          hint={t.fields.crewJobTitleHint}
          required
        />
        <FormField
          id="ownerCompanyName"
          label={t.fields.crewOwnerCompanyName}
          value={data.ownerCompanyName}
          onChange={(v) => onChange("ownerCompanyName", v)}
          required
        />
        <FormField
          id="ownerCompanyPhone"
          label={t.fields.crewOwnerCompanyPhone}
          value={data.ownerCompanyPhone}
          onChange={(v) => onChange("ownerCompanyPhone", v.replace(/\D/g, "").slice(0, 20))}
          type="tel"
          hint={t.fields.crewOwnerCompanyPhoneHint}
          required
        />
      </div>

      <div className={`sm:col-span-2 space-y-4 ${formPanelClassName}`}>
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.crewVisaAgencySection}
        </p>
        <RadioYesNoField
          id="usedRecruitingAgency"
          label={t.fields.crewUsedRecruitingAgency}
          value={data.usedRecruitingAgency}
          onChange={(v) => {
            onChange("usedRecruitingAgency", v);
            if (v === "no") clearAgency();
          }}
          yesLabel={t.options.yes}
          noLabel={t.options.no}
          required
        />
        {showAgency ? (
          <div className={`space-y-4 ${formPanelInsetClassName}`}>
            <FormField
              id="agencyName"
              label={t.fields.crewAgencyName}
              value={data.agencyName}
              onChange={(v) => onChange("agencyName", v)}
              required
            />
            <FormField
              id="agencyContactSurname"
              label={t.fields.crewAgencyContactSurname}
              value={data.agencyContactSurname}
              onChange={(v) => onChange("agencyContactSurname", v)}
              required
            />
            <FormField
              id="agencyContactGivenNames"
              label={t.fields.crewAgencyContactGivenNames}
              value={data.agencyContactGivenNames}
              onChange={(v) => onChange("agencyContactGivenNames", v)}
              required
            />
            <FormField
              id="agencyStreet1"
              label={t.fields.crewAgencyStreet1}
              value={data.agencyStreet1}
              onChange={(v) => onChange("agencyStreet1", v)}
              required
            />
            <FormField
              id="agencyStreet2"
              label={t.fields.crewAgencyStreet2}
              value={data.agencyStreet2}
              onChange={(v) => onChange("agencyStreet2", v)}
              hint={t.fields.crewAgencyStreet2Hint}
            />
            <FormField
              id="agencyCity"
              label={t.fields.crewAgencyCity}
              value={data.agencyCity}
              onChange={(v) => onChange("agencyCity", v)}
              required
            />
            <div className="space-y-2">
              <FormField
                id="agencyState"
                label={t.fields.crewAgencyState}
                value={data.agencyState}
                onChange={(v) => onChange("agencyState", v)}
                required={data.agencyStateDoesNotApply !== "yes"}
                disabled={data.agencyStateDoesNotApply === "yes"}
              />
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={data.agencyStateDoesNotApply === "yes"}
                  onChange={(e) => {
                    onChange("agencyStateDoesNotApply", e.target.checked ? "yes" : "no");
                    if (e.target.checked) onChange("agencyState", "");
                  }}
                  className={formCheckboxClassName}
                />
                {t.fields.crewAgencyStateDoesNotApply}
              </label>
            </div>
            <div className="space-y-2">
              <FormField
                id="agencyPostalCode"
                label={t.fields.crewAgencyPostalCode}
                value={data.agencyPostalCode}
                onChange={(v) => onChange("agencyPostalCode", v)}
                required={data.agencyPostalDoesNotApply !== "yes"}
                disabled={data.agencyPostalDoesNotApply === "yes"}
              />
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={data.agencyPostalDoesNotApply === "yes"}
                  onChange={(e) => {
                    onChange("agencyPostalDoesNotApply", e.target.checked ? "yes" : "no");
                    if (e.target.checked) onChange("agencyPostalCode", "");
                  }}
                  className={formCheckboxClassName}
                />
                {t.fields.crewAgencyPostalDoesNotApply}
              </label>
            </div>
            <FormField
              id="agencyCountry"
              label={t.fields.crewAgencyCountry}
              value={data.agencyCountry}
              onChange={(v) => onChange("agencyCountry", v)}
              required
            />
            <FormField
              id="agencyPhone"
              label={t.fields.crewAgencyPhone}
              value={data.agencyPhone}
              onChange={(v) => onChange("agencyPhone", v.replace(/\D/g, "").slice(0, 20))}
              type="tel"
              required
            />
          </div>
        ) : null}
      </div>

      <div className={`sm:col-span-2 space-y-4 ${formPanelClassName}`}>
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.crewVisaVesselSection}
        </p>
        <RadioYesNoField
          id="servingSeagoingVessel"
          label={t.fields.crewServingSeagoingVessel}
          value={data.servingSeagoingVessel}
          onChange={(v) => {
            onChange("servingSeagoingVessel", v);
            if (v === "no") clearVessel();
          }}
          yesLabel={t.options.yes}
          noLabel={t.options.no}
          required
        />
        {showVessel ? (
          <div className={`space-y-4 ${formPanelInsetClassName}`}>
            <FormField
              id="vesselName"
              label={t.fields.crewVesselName}
              value={data.vesselName}
              onChange={(v) => onChange("vesselName", v)}
              required
            />
            <FormField
              id="vesselIdentificationNumber"
              label={t.fields.crewVesselIdentificationNumber}
              value={data.vesselIdentificationNumber}
              onChange={(v) => onChange("vesselIdentificationNumber", v)}
              required
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
