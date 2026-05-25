"use client";

import type { ReactNode } from "react";

const summaryClassName =
  "cursor-pointer list-none font-medium text-navy-900 marker:content-none dark:text-slate-100 [&::-webkit-details-marker]:hidden";

const chevron = (
  <svg
    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-180 dark:text-slate-500"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden
  >
    <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type DisclosureProps = {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
  panelClassName?: string;
  defaultOpen?: boolean;
};

export function Disclosure({ summary, children, className = "", panelClassName = "", defaultOpen }: DisclosureProps) {
  const openProps = defaultOpen === undefined ? {} : { open: defaultOpen };

  return (
    <details className={`group ${className}`} {...openProps}>
      <summary className={summaryClassName}>
        <span className="flex items-start justify-between gap-3 py-0.5">
          <span className="text-sm leading-snug">{summary}</span>
          {chevron}
        </span>
      </summary>
      <div className={`mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 ${panelClassName}`}>
        {children}
      </div>
    </details>
  );
}

type DisclosureGroupProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

export function DisclosureGroup({ children, className = "", "aria-label": ariaLabel }: DisclosureGroupProps) {
  return (
    <div
      className={`divide-y divide-slate-200/90 rounded-xl border border-slate-200/90 bg-white shadow-sm shadow-slate-900/[0.03] dark:divide-slate-700/80 dark:border-slate-700/80 dark:bg-slate-900/40 ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
}

export function DisclosureItem({ summary, children, defaultOpen }: Omit<DisclosureProps, "className" | "panelClassName">) {
  return (
    <Disclosure summary={summary} className="px-4 py-3.5 sm:px-5 sm:py-4" panelClassName="pb-0.5">
      {children}
    </Disclosure>
  );
}
