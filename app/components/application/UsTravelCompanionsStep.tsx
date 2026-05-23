"use client";

import { useMemo } from "react";
import type { TravelCompanionsInfo } from "@/lib/application-form/types";
import type { TravelCompanionEntry } from "@/lib/application-form/travel-companion";
import type { ApplicationFormCopy } from "@/lib/locales/application";
import { FormField } from "./FormField";
import { RadioYesNoField } from "./RadioYesNoField";

type Props = {
  data: TravelCompanionsInfo;
  onChange: <K extends keyof TravelCompanionsInfo>(key: K, value: TravelCompanionsInfo[K]) => void;
  onCompanionsChange: (companions: TravelCompanionEntry[]) => void;
  t: ApplicationFormCopy;
};

export function UsTravelCompanionsStep({ data, onChange, onCompanionsChange, t }: Props) {
  const relationshipOptions = useMemo(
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

  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      <p className="sm:col-span-2 text-sm text-slate-600 dark:text-slate-400">
        {t.fields.travelCompanionsIntro}
      </p>

      <RadioYesNoField
        id="othersTraveling"
        label={t.fields.othersTraveling}
        value={data.othersTraveling}
        onChange={(v) => {
          onChange("othersTraveling", v);
          if (v === "no") onCompanionsChange([{ surname: "", givenNames: "", relationship: "" }]);
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        hint={t.fields.othersTravelingHelp}
        required
      />

      {data.othersTraveling === "yes" ? (
        <div className="sm:col-span-2 space-y-4 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
            {t.fields.companionsListSection}
          </p>
          {data.companions.map((person, index) => (
            <div
              key={index}
              className="space-y-3 rounded-md border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                  {t.fields.companionPersonTitle}{" "}
                  {data.companions.length > 1 ? index + 1 : ""}
                </p>
                {data.companions.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => onCompanionsChange(data.companions.filter((_, i) => i !== index))}
                    className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                  >
                    {t.fields.companionRemove}
                  </button>
                ) : null}
              </div>
              <FormField
                id={`companionSurname-${index}`}
                label={t.fields.companionSurname}
                value={person.surname}
                onChange={(v) => {
                  const next = [...data.companions];
                  next[index] = { ...next[index], surname: v };
                  onCompanionsChange(next);
                }}
                required
              />
              <FormField
                id={`companionGivenNames-${index}`}
                label={t.fields.companionGivenNames}
                value={person.givenNames}
                onChange={(v) => {
                  const next = [...data.companions];
                  next[index] = { ...next[index], givenNames: v };
                  onCompanionsChange(next);
                }}
                required
              />
              <FormField
                id={`companionRelationship-${index}`}
                label={t.fields.companionRelationship}
                value={person.relationship}
                onChange={(v) => {
                  const next = [...data.companions];
                  next[index] = { ...next[index], relationship: v };
                  onCompanionsChange(next);
                }}
                as="select"
                options={relationshipOptions}
                required
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              onCompanionsChange([
                ...data.companions,
                { surname: "", givenNames: "", relationship: "" },
              ])
            }
            className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 dark:border-slate-600 dark:text-slate-100"
          >
            + {t.fields.companionAdd}
          </button>
        </div>
      ) : null}

      <RadioYesNoField
        id="travelingAsGroup"
        label={t.fields.travelingAsGroup}
        value={data.travelingAsGroup}
        onChange={(v) => {
          onChange("travelingAsGroup", v);
          if (v === "no") onChange("groupName", "");
        }}
        yesLabel={t.options.yes}
        noLabel={t.options.no}
        required
      />

      {data.travelingAsGroup === "yes" ? (
        <div className="sm:col-span-2 border-l-2 border-slate-200 pl-4 dark:border-slate-700">
          <FormField
            id="groupName"
            label={t.fields.groupName}
            value={data.groupName}
            onChange={(v) => onChange("groupName", v)}
            required
          />
        </div>
      ) : null}
    </div>
  );
}
