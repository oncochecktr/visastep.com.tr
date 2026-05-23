import { formatDateMaskInput, DATE_MASK_PLACEHOLDER } from "@/lib/application-form/date-mask";
import { FormField } from "./FormField";

type DateMaskFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  hint?: string;
  disabled?: boolean;
};

export function DateMaskField({
  id,
  label,
  value,
  onChange,
  required,
  hint,
  disabled,
}: DateMaskFieldProps) {
  return (
    <FormField
      id={id}
      label={label}
      value={value}
      onChange={(v) => onChange(formatDateMaskInput(v))}
      placeholder={DATE_MASK_PLACEHOLDER}
      inputMode="numeric"
      maxLength={10}
      required={required}
      hint={hint}
      disabled={disabled}
    />
  );
}
