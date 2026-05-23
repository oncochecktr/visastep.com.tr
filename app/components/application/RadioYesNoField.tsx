type RadioYesNoFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  yesLabel: string;
  noLabel: string;
  required?: boolean;
  hint?: string;
};

export function RadioYesNoField({
  id,
  label,
  value,
  onChange,
  yesLabel,
  noLabel,
  required,
  hint,
}: RadioYesNoFieldProps) {
  const name = id;

  return (
    <fieldset className="min-w-0 sm:col-span-2">
      <legend className="block break-words text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </legend>
      {hint ? <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">{hint}</p> : null}
      <div className="mt-2 flex flex-wrap gap-4">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
          <input
            type="radio"
            name={name}
            value="yes"
            checked={value === "yes"}
            onChange={() => onChange("yes")}
            className="h-4 w-4 border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600 dark:bg-slate-900 dark:focus:ring-sky-500"
          />
          {yesLabel}
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
          <input
            type="radio"
            name={name}
            value="no"
            checked={value === "no"}
            onChange={() => onChange("no")}
            className="h-4 w-4 border-slate-300 text-navy-900 focus:ring-navy-900 dark:border-slate-600 dark:bg-slate-900 dark:focus:ring-sky-500"
          />
          {noLabel}
        </label>
      </div>
    </fieldset>
  );
}
