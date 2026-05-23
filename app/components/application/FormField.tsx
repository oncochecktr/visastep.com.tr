type FormFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel" | "date" | "number";
  required?: boolean;
  hint?: string;
  placeholder?: string;
  inputMode?: "text" | "numeric";
  maxLength?: number;
  as?: "input" | "textarea" | "select";
  options?: { value: string; label: string }[];
  disabled?: boolean;
};

const inputClass =
  "mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-500 dark:focus:ring-sky-500";

export function FormField({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  hint,
  placeholder,
  inputMode,
  maxLength,
  as = "input",
  options,
  disabled,
}: FormFieldProps) {
  const disabledClass = disabled ? " cursor-not-allowed opacity-60" : "";
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block break-words text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </label>
      {hint ? <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">{hint}</p> : null}
      {as === "textarea" ? (
        <textarea
          id={id}
          name={id}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass + disabledClass}
          disabled={disabled}
        />
      ) : as === "select" ? (
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass + disabledClass}
          disabled={disabled}
        >
          {options?.map((opt) => (
            <option key={opt.value || "empty"} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass + disabledClass}
          placeholder={placeholder}
          inputMode={inputMode}
          maxLength={maxLength}
          autoComplete="off"
          disabled={disabled}
        />
      )}
    </div>
  );
}
