"use client";

import { MAX_LANGUAGES, emptyLanguage } from "@/lib/application-form/language-entry";
import type { LanguageEntry } from "@/lib/application-form/language-entry";
import { MAX_ORGANIZATIONS, emptyOrganization } from "@/lib/application-form/organization-entry";
import type { OrganizationEntry } from "@/lib/application-form/organization-entry";
import { MAX_TRAVEL_COUNTRIES, emptyTravelCountry } from "@/lib/application-form/travel-country-entry";
import type { TravelCountryEntry } from "@/lib/application-form/travel-country-entry";
import type { ProfessionInfo } from "@/lib/application-form/types";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { DateMaskField } from "./DateMaskField";
import { FormField } from "./FormField";
import { RadioYesNoField } from "./RadioYesNoField";

type Props = {
  data: ProfessionInfo;
  onChange: <K extends keyof ProfessionInfo>(key: K, value: ProfessionInfo[K]) => void;
  onLanguagesChange: (rows: LanguageEntry[]) => void;
  onTravelCountriesChange: (rows: TravelCountryEntry[]) => void;
  onOrganizationsChange: (rows: OrganizationEntry[]) => void;
  t: ApplicationFormCopy;
};

export function UsWorkEducationAdditionalSection({
  data,
  onChange,
  onLanguagesChange,
  onTravelCountriesChange,
  onOrganizationsChange,
  t,
}: Props) {
  return (
    <>
      <div className="sm:col-span-2 border-t border-slate-200 pt-6 dark:border-slate-700">
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.additionalWorkEducationSection}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
          {t.fields.additionalWorkEducationNote}
        </p>
      </div>

      <RadioYesNoField
        id="belongsToClanOrTribe"
        label={t.fields.belongsToClanOrTribe}
        value={data.belongsToClanOrTribe}
        onChange={(v) => {
          onChange("belongsToClanOrTribe", v);
          if (v === "no") onChange("clanOrTribeName", "");
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.belongsToClanOrTribe === "yes" ? (
        <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <FormField
            id="clanOrTribeName"
            label={t.fields.clanOrTribeName}
            value={data.clanOrTribeName}
            onChange={(v) => onChange("clanOrTribeName", v)}
            required
          />
        </div>
      ) : null}

      <div className="sm:col-span-2 space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40">
        <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
          {t.fields.languagesSection}
        </p>
        {data.languages.map((lang, index) => (
          <div key={index} className="flex items-end gap-2">
            <div className="min-w-0 flex-1">
              <FormField
                id={`languageName-${index}`}
                label={t.fields.languageName}
                value={lang.name}
                onChange={(v) => {
                  const next = [...data.languages];
                  next[index] = { name: v };
                  onLanguagesChange(next);
                }}
                required={index === 0}
              />
            </div>
            {data.languages.length > 1 ? (
              <button
                type="button"
                onClick={() => onLanguagesChange(data.languages.filter((_, i) => i !== index))}
                className="mb-1 shrink-0 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {t.fields.languageRemove}
              </button>
            ) : null}
          </div>
        ))}
        {data.languages.length < MAX_LANGUAGES ? (
          <button
            type="button"
            onClick={() => onLanguagesChange([...data.languages, emptyLanguage()])}
            className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2 text-sm font-semibold text-navy-900 dark:border-slate-600 dark:text-slate-100"
          >
            + {t.fields.languageAdd}
          </button>
        ) : null}
      </div>

      <RadioYesNoField
        id="traveledLastFiveYears"
        label={t.fields.traveledLastFiveYears}
        value={data.traveledLastFiveYears}
        onChange={(v) => {
          onChange("traveledLastFiveYears", v);
          if (v === "no") onTravelCountriesChange([emptyTravelCountry()]);
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.traveledLastFiveYears === "yes" ? (
        <div className="sm:col-span-2 space-y-3 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          {data.travelCountries.map((row, index) => (
            <div key={index} className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <FormField
                  id={`travelCountry-${index}`}
                  label={t.fields.travelCountryRegion}
                  value={row.country}
                  onChange={(v) => {
                    const next = [...data.travelCountries];
                    next[index] = { country: v };
                    onTravelCountriesChange(next);
                  }}
                  required
                />
              </div>
              {data.travelCountries.length > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    onTravelCountriesChange(data.travelCountries.filter((_, i) => i !== index))
                  }
                  className="mb-1 shrink-0 text-xs font-medium text-red-600 dark:text-red-400"
                >
                  {t.fields.travelCountryRemove}
                </button>
              ) : null}
            </div>
          ))}
          {data.travelCountries.length < MAX_TRAVEL_COUNTRIES ? (
            <button
              type="button"
              onClick={() =>
                onTravelCountriesChange([...data.travelCountries, emptyTravelCountry()])
              }
              className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2 text-sm font-semibold"
            >
              + {t.fields.travelCountryAdd}
            </button>
          ) : null}
        </div>
      ) : null}

      <RadioYesNoField
        id="belongedToOrganization"
        label={t.fields.belongedToOrganization}
        value={data.belongedToOrganization}
        onChange={(v) => {
          onChange("belongedToOrganization", v);
          if (v === "no") onOrganizationsChange([emptyOrganization()]);
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.belongedToOrganization === "yes" ? (
        <div className="sm:col-span-2 space-y-3 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          {data.organizations.map((org, index) => (
            <div key={index} className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <FormField
                  id={`organizationName-${index}`}
                  label={t.fields.organizationNameField}
                  value={org.name}
                  onChange={(v) => {
                    const next = [...data.organizations];
                    next[index] = { name: v };
                    onOrganizationsChange(next);
                  }}
                  required
                />
              </div>
              {data.organizations.length > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    onOrganizationsChange(data.organizations.filter((_, i) => i !== index))
                  }
                  className="mb-1 shrink-0 text-xs font-medium text-red-600 dark:text-red-400"
                >
                  {t.fields.organizationRemove}
                </button>
              ) : null}
            </div>
          ))}
          {data.organizations.length < MAX_ORGANIZATIONS ? (
            <button
              type="button"
              onClick={() => onOrganizationsChange([...data.organizations, emptyOrganization()])}
              className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2 text-sm font-semibold"
            >
              + {t.fields.organizationAdd}
            </button>
          ) : null}
        </div>
      ) : null}

      <RadioYesNoField
        id="specializedSkills"
        label={t.fields.specializedSkills}
        value={data.specializedSkills}
        onChange={(v) => {
          onChange("specializedSkills", v);
          if (v === "no") onChange("specializedSkillsExplain", "");
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.specializedSkills === "yes" ? (
        <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <FormField
            id="specializedSkillsExplain"
            label={t.fields.explain}
            value={data.specializedSkillsExplain}
            onChange={(v) => onChange("specializedSkillsExplain", v)}
            as="textarea"
            required
          />
        </div>
      ) : null}

      <RadioYesNoField
        id="servedInMilitary"
        label={t.fields.servedInMilitary}
        value={data.servedInMilitary}
        onChange={(v) => {
          onChange("servedInMilitary", v);
          if (v === "no") {
            onChange("militaryCountry", "");
            onChange("militaryBranch", "");
            onChange("militaryRank", "");
            onChange("militarySpecialty", "");
            onChange("militaryDateFrom", "");
            onChange("militaryDateTo", "");
          }
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.servedInMilitary === "yes" ? (
        <div className="sm:col-span-2 space-y-3 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <FormField
            id="militaryCountry"
            label={t.fields.militaryCountry}
            value={data.militaryCountry}
            onChange={(v) => onChange("militaryCountry", v)}
            required
          />
          <FormField
            id="militaryBranch"
            label={t.fields.militaryBranch}
            value={data.militaryBranch}
            onChange={(v) => onChange("militaryBranch", v)}
            required
          />
          <FormField
            id="militaryRank"
            label={t.fields.militaryRank}
            value={data.militaryRank}
            onChange={(v) => onChange("militaryRank", v)}
            required
          />
          <FormField
            id="militarySpecialty"
            label={t.fields.militarySpecialty}
            value={data.militarySpecialty}
            onChange={(v) => onChange("militarySpecialty", v)}
            required
          />
          <DateMaskField
            id="militaryDateFrom"
            label={t.fields.militaryDateFrom}
            value={data.militaryDateFrom}
            onChange={(v) => onChange("militaryDateFrom", v)}
            hint={t.fields.dateFormatHint}
            required
          />
          <DateMaskField
            id="militaryDateTo"
            label={t.fields.militaryDateTo}
            value={data.militaryDateTo}
            onChange={(v) => onChange("militaryDateTo", v)}
            hint={t.fields.dateFormatHint}
            required
          />
        </div>
      ) : null}

      <RadioYesNoField
        id="paramilitaryInvolvement"
        label={t.fields.paramilitaryInvolvement}
        value={data.paramilitaryInvolvement}
        onChange={(v) => {
          onChange("paramilitaryInvolvement", v);
          if (v === "no") onChange("paramilitaryExplain", "");
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.paramilitaryInvolvement === "yes" ? (
        <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <FormField
            id="paramilitaryExplain"
            label={t.fields.explain}
            value={data.paramilitaryExplain}
            onChange={(v) => onChange("paramilitaryExplain", v)}
            as="textarea"
            required
          />
        </div>
      ) : null}
    </>
  );
}
