"use client";

import type { ReactNode } from "react";

const indicatorClassName =
  "relative flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center rounded-full border-2 border-slate-300 bg-white transition-[border-color,background-color,box-shadow] after:h-1.5 after:w-1.5 after:scale-0 after:rounded-full after:bg-white after:transition-transform after:content-[''] peer-checked:border-navy-900 peer-checked:bg-navy-900 peer-checked:after:scale-100 peer-focus-visible:ring-2 peer-focus-visible:ring-navy-900/25 peer-focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-900 dark:peer-checked:border-sky-500 dark:peer-checked:bg-sky-500 dark:peer-focus-visible:ring-sky-500/30";

type RadioOptionProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  children: ReactNode;
  id?: string;
};

export function RadioOption({ name, value, checked, onChange, children, id }: RadioOptionProps) {
  const optionId = id ?? `${name}-${value}`;

  return (
    <label
      htmlFor={optionId}
      className="inline-flex min-h-[2.75rem] cursor-pointer select-none items-center gap-2.5 rounded-md px-1 py-1 text-sm text-slate-800 transition-colors hover:text-navy-900 has-[:checked]:font-medium has-[:checked]:text-navy-900 dark:text-slate-200 dark:hover:text-slate-50 dark:has-[:checked]:text-slate-50"
    >
      <input
        id={optionId}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />
      <span className={indicatorClassName} aria-hidden="true" />
      {children}
    </label>
  );
}

type RadioGroupProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: ReactNode }[];
  className?: string;
};

export function RadioGroup({ name, value, onChange, options, className }: RadioGroupProps) {
  return (
    <div className={className ?? "flex flex-wrap gap-1 sm:gap-2"}>
      {options.map((option) => (
        <RadioOption
          key={option.value}
          name={name}
          value={option.value}
          checked={value === option.value}
          onChange={onChange}
        >
          {option.label}
        </RadioOption>
      ))}
    </div>
  );
}
