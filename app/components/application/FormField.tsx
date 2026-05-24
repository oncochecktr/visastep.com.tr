import {
  formControlClassName,
  formControlSpacingClassName,
  formHintClassName,
} from "./form-control-styles";

type FormFieldProps = {
  id: string;
  label: string;
  /** Resmi Schengen formu ile eşleşmesi için alan numarası (örn. 1, "7a") */
  fieldNumber?: string | number;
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

export function FormField({
  id,
  label,
  fieldNumber,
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
  const controlClass = `${formControlClassName} ${formControlSpacingClassName}${disabledClass}`;
  const textareaClass = `${controlClass} min-h-[5.5rem] resize-y leading-relaxed`;
  const selectClass = `${controlClass} cursor-pointer`;

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block break-words text-sm font-medium text-slate-700 dark:text-slate-300">
        {fieldNumber != null ? (
          <span className="field-number mr-1 tabular-nums text-slate-500 dark:text-slate-400">{fieldNumber}.</span>
        ) : null}
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </label>
      {hint ? <p className={formHintClassName}>{hint}</p> : null}
      {as === "textarea" ? (
        <textarea
          id={id}
          name={id}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={textareaClass}
          placeholder={placeholder}
          disabled={disabled}
        />
      ) : as === "select" ? (
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={selectClass}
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
          className={controlClass}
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
