"use client";

import type { SocialMediaAccount } from "@/lib/application-form/social-media-account";
import { FormField } from "./FormField";

type PlatformOption = { value: string; label: string };

type Props = {
  accounts: SocialMediaAccount[];
  onChange: (accounts: SocialMediaAccount[]) => void;
  platformOptions: PlatformOption[];
  labels: {
    accountTitle: string;
    platform: string;
    identifier: string;
    identifierHint: string;
    identifierNoneHint: string;
    addAccount: string;
    removeAccount: string;
  };
};

export function SocialMediaAccountsEditor({
  accounts,
  onChange,
  platformOptions,
  labels,
}: Props) {
  const updateRow = (index: number, patch: Partial<SocialMediaAccount>) => {
    const next = accounts.map((row, i) => (i === index ? { ...row, ...patch } : row));
    onChange(next);
  };

  const addRow = () => {
    onChange([...accounts, { platform: "", identifier: "" }]);
  };

  const removeRow = (index: number) => {
    if (accounts.length <= 1) return;
    onChange(accounts.filter((_, i) => i !== index));
  };

  return (
    <div className="sm:col-span-2 space-y-4">
      {accounts.map((row, index) => {
        const isNone = row.platform === "NONE";
        const showIdentifier = row.platform && !isNone;

        return (
          <div
            key={index}
            className="rounded-lg border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/50"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                {labels.accountTitle} {accounts.length > 1 ? index + 1 : null}
              </p>
              {accounts.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removeRow(index)}
                  className="text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400"
                >
                  {labels.removeAccount}
                </button>
              ) : null}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <FormField
                  id={`socialPlatform-${index}`}
                  label={labels.platform}
                  value={row.platform}
                  onChange={(v) => {
                    const patch: Partial<SocialMediaAccount> = { platform: v };
                    if (v === "NONE" || !v) patch.identifier = "";
                    updateRow(index, patch);
                  }}
                  as="select"
                  options={platformOptions}
                  required
                />
              </div>
              {showIdentifier ? (
                <div className="sm:col-span-2">
                  <FormField
                    id={`socialIdentifier-${index}`}
                    label={labels.identifier}
                    value={row.identifier}
                    onChange={(v) => updateRow(index, { identifier: v })}
                    hint={labels.identifierHint}
                    placeholder="@kullaniciadi"
                    required
                  />
                </div>
              ) : isNone ? (
                <p className="sm:col-span-2 text-xs text-slate-500 dark:text-slate-400">
                  {labels.identifierNoneHint}
                </p>
              ) : null}
            </div>
          </div>
        );
      })}

      <button
        type="button"
        onClick={addRow}
        className="touch-manipulation w-full rounded-md border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:bg-slate-800"
      >
        + {labels.addAccount}
      </button>
    </div>
  );
}
