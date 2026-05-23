"use client";

import { useMemo } from "react";
import { US_STATES } from "@/lib/application-form/us-states";
import type { UsContactInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { FormField } from "./FormField";

type Props = {
  data: UsContactInfo;
  onChange: <K extends keyof UsContactInfo>(key: K, value: UsContactInfo[K]) => void;
  t: ApplicationFormCopy;
};

export function UsContactStep({ data, onChange, t }: Props) {
  const stateOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      ...US_STATES.map((s) => ({ value: s.value, label: s.label })),
    ],
    [t],
  );

  const relationshipOptions = useMemo(
    () => [
      { value: "", label: t.options.select },
      { value: "R", label: t.options.usContactRelRelative },
      { value: "S", label: t.options.usContactRelSpouse },
      { value: "C", label: t.options.usContactRelFriend },
      { value: "B", label: t.options.usContactRelBusiness },
      { value: "P", label: t.options.usContactRelEmployer },
      { value: "H", label: t.options.usContactRelSchool },
      { value: "O", label: t.options.usContactRelOther },
    ],
    [t],
  );

  const personFieldsDisabled = data.contactPersonDoesNotKnow === "yes";
  const orgFieldDisabled = data.organizationDoesNotKnow === "yes";
  const hotelStyleContact = personFieldsDisabled;

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <p className="sm:col-span-2 text-sm text-slate-600 dark:text-slate-400">
        {t.fields.usContactIntro}
      </p>

      <div
        className="sm:col-span-2 rounded-md border border-sky-200 bg-sky-50/90 px-4 py-3 text-sm text-sky-950 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100"
        role="note"
      >
        <p className="font-medium">{t.fields.usContactHelpTitle}</p>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sky-900/90 dark:text-sky-200/90">
          <li>{t.fields.usContactHelpHotel}</li>
          <li>{t.fields.usContactHelpNoAcquaintance}</li>
          <li>{t.fields.usContactHelpStudent}</li>
          <li>{t.fields.usContactHelpBusiness}</li>
        </ul>
      </div>

      <div className="sm:col-span-2 space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40">
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.usContactPersonSection}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-500">{t.fields.usContactPersonSectionHint}</p>
        <FormField
          id="contactSurname"
          label={t.fields.contactSurname}
          value={data.contactSurname}
          onChange={(v) => onChange("contactSurname", v)}
          required={!personFieldsDisabled}
          disabled={personFieldsDisabled}
        />
        <FormField
          id="contactGivenNames"
          label={t.fields.contactGivenNames}
          value={data.contactGivenNames}
          onChange={(v) => onChange("contactGivenNames", v)}
          required={!personFieldsDisabled}
          disabled={personFieldsDisabled}
        />
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={data.contactPersonDoesNotKnow === "yes"}
            onChange={(e) => {
              const checked = e.target.checked;
              onChange("contactPersonDoesNotKnow", checked ? "yes" : "no");
              if (checked) {
                onChange("contactSurname", "");
                onChange("contactGivenNames", "");
                onChange("organizationDoesNotKnow", "");
              }
            }}
            className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600"
          />
          {t.fields.contactPersonDoesNotKnow}
        </label>
      </div>

      <div className="sm:col-span-2 space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40">
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.usContactOrganizationSection}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-500">
          {hotelStyleContact ? t.fields.usContactOrganizationHotelHint : t.fields.usContactOrganizationHint}
        </p>
        <FormField
          id="organizationName"
          label={t.fields.organizationName}
          value={data.organizationName}
          onChange={(v) => onChange("organizationName", v)}
          hint={hotelStyleContact ? t.fields.organizationNameHotelExample : t.fields.organizationNameHint}
          required
          disabled={orgFieldDisabled}
        />
        {!hotelStyleContact ? (
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={data.organizationDoesNotKnow === "yes"}
              onChange={(e) => {
                onChange("organizationDoesNotKnow", e.target.checked ? "yes" : "no");
                if (e.target.checked) onChange("organizationName", "");
              }}
              className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600"
            />
            {t.fields.organizationDoesNotKnow}
          </label>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        <FormField
          id="usContactRelationship"
          label={t.fields.usContactRelationship}
          value={data.relationship}
          onChange={(v) => onChange("relationship", v)}
          as="select"
          options={relationshipOptions}
          hint={hotelStyleContact ? t.fields.usContactRelationshipHotelHint : t.fields.usContactRelationshipHint}
          required
        />
      </div>

      <div className="sm:col-span-2 border-t border-slate-200 pt-4 dark:border-slate-700">
        <p className="mb-3 text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.usContactAddressSection}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <FormField
              id="usContactStreet1"
              label={t.fields.usContactStreet1}
              value={data.usStreet1}
              onChange={(v) => onChange("usStreet1", v)}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <FormField
              id="usContactStreet2"
              label={t.fields.usContactStreet2}
              value={data.usStreet2}
              onChange={(v) => onChange("usStreet2", v)}
              hint={t.fields.usContactStreet2Hint}
            />
          </div>
          <FormField
            id="usContactCity"
            label={t.fields.usContactCity}
            value={data.usCity}
            onChange={(v) => onChange("usCity", v)}
            required
          />
          <FormField
            id="usContactState"
            label={t.fields.usContactState}
            value={data.usState}
            onChange={(v) => onChange("usState", v)}
            as="select"
            options={stateOptions}
            required
          />
          <div className="sm:col-span-2">
            <FormField
              id="usContactZip"
              label={t.fields.usContactZip}
              value={data.usZip}
              onChange={(v) => onChange("usZip", v)}
              hint={t.fields.usContactZipHint}
            />
          </div>
        </div>
      </div>

      <FormField
        id="usContactPhone"
        label={t.fields.usContactPhone}
        type="tel"
        value={data.phone}
        onChange={(v) => onChange("phone", v.replace(/\D/g, "").slice(0, 15))}
        hint={t.fields.usContactPhoneHint}
        required
      />

      <div className="space-y-2">
        <FormField
          id="usContactEmail"
          label={t.fields.usContactEmail}
          type="email"
          value={data.email}
          onChange={(v) => onChange("email", v)}
          hint={t.fields.usContactEmailHint}
          required={data.emailDoesNotApply !== "yes"}
        />
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={data.emailDoesNotApply === "yes"}
            onChange={(e) => {
              onChange("emailDoesNotApply", e.target.checked ? "yes" : "no");
              if (e.target.checked) onChange("email", "");
            }}
            className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600"
          />
          {t.fields.usContactEmailDoesNotApply}
        </label>
      </div>
    </div>
  );
}
