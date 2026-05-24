import { RadioGroup } from "./RadioControl";
import { formHintClassName } from "./form-control-styles";

type RadioYesNoFieldProps = {
  id: string;
  label: string;
  fieldNumber?: string | number;
  value: string;
  onChange: (value: string) => void;
  yesLabel: string;
  noLabel: string;
  required?: boolean;
  hint?: string;
  /** 1 = yarım kolon (2’li grid), 2 = tam satır (varsayılan) */
  span?: 1 | 2;
};

export function RadioYesNoField({
  id,
  label,
  fieldNumber,
  value,
  onChange,
  yesLabel,
  noLabel,
  required,
  hint,
  span = 2,
}: RadioYesNoFieldProps) {
  return (
    <fieldset className={`min-w-0${span === 2 ? " sm:col-span-2" : ""}`}>
      <legend className="block break-words text-sm font-medium text-slate-700 dark:text-slate-300">
        {fieldNumber != null ? (
          <span className="field-number mr-1 tabular-nums text-slate-500 dark:text-slate-400">{fieldNumber}.</span>
        ) : null}
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </legend>
      {hint ? <p className={formHintClassName}>{hint}</p> : null}
      <RadioGroup
        name={id}
        value={value}
        onChange={onChange}
        className="mt-2 flex flex-wrap gap-1 sm:gap-2"
        options={[
          { value: "yes", label: yesLabel },
          { value: "no", label: noLabel },
        ]}
      />
    </fieldset>
  );
}
