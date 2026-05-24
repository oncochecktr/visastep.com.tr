"use client";

import type { AdditionalPointOfContactEntry } from "@/lib/application-form/additional-point-of-contact";
import {
  MAX_ADDITIONAL_POINT_OF_CONTACTS,
  emptyAdditionalPointOfContact,
} from "@/lib/application-form/additional-point-of-contact";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { FormField } from "./FormField";
import {
  formCheckboxClassName,
  formDashedButtonClassName,
  formPanelClassName,
} from "./form-control-styles";

type Props = {
  contacts: AdditionalPointOfContactEntry[];
  onContactsChange: (contacts: AdditionalPointOfContactEntry[]) => void;
  t: ApplicationFormCopy;
};

export function UsAdditionalPointOfContactStep({ contacts, onContactsChange, t }: Props) {
  const updateContact = (index: number, patch: Partial<AdditionalPointOfContactEntry>) => {
    const next = [...contacts];
    next[index] = { ...next[index], ...patch };
    onContactsChange(next);
  };

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <div
        className="sm:col-span-2 rounded-md border border-amber-200 bg-amber-50/90 px-4 py-3 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"
        role="note"
      >
        <p className="font-medium">{t.fields.additionalPointOfContactNoteTitle}</p>
        <p className="mt-1 text-amber-900/90 dark:text-amber-200/90">
          {t.fields.additionalPointOfContactNote}
        </p>
      </div>

      {contacts.map((person, index) => (
        <div key={index} className={`sm:col-span-2 space-y-4 ${formPanelClassName}`}>
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
              {t.fields.additionalPointOfContactPersonTitle}{" "}
              {contacts.length > 1 ? index + 1 : ""}
            </p>
            {contacts.length > 2 ? (
              <button
                type="button"
                onClick={() => onContactsChange(contacts.filter((_, i) => i !== index))}
                className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
              >
                {t.fields.additionalPointOfContactRemove}
              </button>
            ) : null}
          </div>

          <FormField
            id={`apocSurname-${index}`}
            label={t.fields.additionalPointOfContactSurname}
            value={person.surname}
            onChange={(v) => updateContact(index, { surname: v })}
            required
          />
          <FormField
            id={`apocGivenNames-${index}`}
            label={t.fields.additionalPointOfContactGivenNames}
            value={person.givenNames}
            onChange={(v) => updateContact(index, { givenNames: v })}
            required
          />
          <FormField
            id={`apocStreet1-${index}`}
            label={t.fields.additionalPointOfContactStreet1}
            value={person.street1}
            onChange={(v) => updateContact(index, { street1: v })}
            required
          />
          <FormField
            id={`apocStreet2-${index}`}
            label={t.fields.additionalPointOfContactStreet2}
            value={person.street2}
            onChange={(v) => updateContact(index, { street2: v })}
            hint={t.fields.additionalPointOfContactStreet2Hint}
          />
          <FormField
            id={`apocCity-${index}`}
            label={t.fields.additionalPointOfContactCity}
            value={person.city}
            onChange={(v) => updateContact(index, { city: v })}
            required
          />
          <div className="space-y-2">
            <FormField
              id={`apocState-${index}`}
              label={t.fields.additionalPointOfContactState}
              value={person.state}
              onChange={(v) => updateContact(index, { state: v })}
              required={person.stateDoesNotApply !== "yes"}
              disabled={person.stateDoesNotApply === "yes"}
            />
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={person.stateDoesNotApply === "yes"}
                onChange={(e) => {
                  const checked = e.target.checked;
                  updateContact(index, {
                    stateDoesNotApply: checked ? "yes" : "no",
                    ...(checked ? { state: "" } : {}),
                  });
                }}
                className={formCheckboxClassName}
              />
              {t.fields.additionalPointOfContactStateDoesNotApply}
            </label>
          </div>
          <div className="space-y-2">
            <FormField
              id={`apocPostal-${index}`}
              label={t.fields.additionalPointOfContactPostalCode}
              value={person.postalCode}
              onChange={(v) => updateContact(index, { postalCode: v })}
              required={person.postalDoesNotApply !== "yes"}
              disabled={person.postalDoesNotApply === "yes"}
            />
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={person.postalDoesNotApply === "yes"}
                onChange={(e) => {
                  const checked = e.target.checked;
                  updateContact(index, {
                    postalDoesNotApply: checked ? "yes" : "no",
                    ...(checked ? { postalCode: "" } : {}),
                  });
                }}
                className={formCheckboxClassName}
              />
              {t.fields.additionalPointOfContactPostalDoesNotApply}
            </label>
          </div>
          <FormField
            id={`apocCountry-${index}`}
            label={t.fields.additionalPointOfContactCountry}
            value={person.country}
            onChange={(v) => updateContact(index, { country: v })}
            required
          />
          <div className="space-y-2">
            <FormField
              id={`apocPhone-${index}`}
              label={t.fields.additionalPointOfContactPhone}
              value={person.phone}
              onChange={(v) => updateContact(index, { phone: v })}
              required={person.phoneDoesNotApply !== "yes"}
              disabled={person.phoneDoesNotApply === "yes"}
              hint={t.fields.additionalPointOfContactPhoneHint}
            />
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={person.phoneDoesNotApply === "yes"}
                onChange={(e) => {
                  const checked = e.target.checked;
                  updateContact(index, {
                    phoneDoesNotApply: checked ? "yes" : "no",
                    ...(checked ? { phone: "" } : {}),
                  });
                }}
                className={formCheckboxClassName}
              />
              {t.fields.additionalPointOfContactPhoneDoesNotApply}
            </label>
          </div>
          <div className="space-y-2">
            <FormField
              id={`apocEmail-${index}`}
              label={t.fields.additionalPointOfContactEmail}
              value={person.email}
              onChange={(v) => updateContact(index, { email: v })}
              required={person.emailDoesNotApply !== "yes"}
              disabled={person.emailDoesNotApply === "yes"}
              hint={t.fields.additionalPointOfContactEmailHint}
            />
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={person.emailDoesNotApply === "yes"}
                onChange={(e) => {
                  const checked = e.target.checked;
                  updateContact(index, {
                    emailDoesNotApply: checked ? "yes" : "no",
                    ...(checked ? { email: "" } : {}),
                  });
                }}
                className={formCheckboxClassName}
              />
              {t.fields.additionalPointOfContactEmailDoesNotApply}
            </label>
          </div>
        </div>
      ))}

      {contacts.length < MAX_ADDITIONAL_POINT_OF_CONTACTS ? (
        <div className="sm:col-span-2">
          <button
            type="button"
            onClick={() => onContactsChange([...contacts, emptyAdditionalPointOfContact()])}
            className={formDashedButtonClassName}
          >
            {t.fields.additionalPointOfContactAddAnother}
          </button>
        </div>
      ) : null}
    </div>
  );
}
