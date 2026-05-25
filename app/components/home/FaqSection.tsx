"use client";

import { useCallback, useId, useState } from "react";
import type { HomeCopy } from "@/lib/locales/home";
import { homeHeadingClass, homeSectionClass, homeSectionInnerClass, homeSubheadingClass } from "./home-styles";

type FaqCopy = HomeCopy["faq"];

function FaqChevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform dark:text-slate-500 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FaqSection({ copy }: { copy: FaqCopy }) {
  const baseId = useId();
  const [openKeys, setOpenKeys] = useState<Set<string>>(() => new Set());

  const toggle = useCallback((key: string) => {
    setOpenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  return (
    <section
      id="sss"
      className={`${homeSectionClass} scroll-mt-20 border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50`}
    >
      <div className={`${homeSectionInnerClass} max-w-3xl`}>
        <h2 className={homeHeadingClass}>{copy.title}</h2>
        {copy.subtitle ? <p className={homeSubheadingClass}>{copy.subtitle}</p> : null}

        <div
          className="mt-8 divide-y divide-slate-200/90 rounded-xl border border-slate-200/90 bg-white shadow-sm shadow-slate-900/[0.03] dark:divide-slate-700/80 dark:border-slate-700/80 dark:bg-slate-900/40"
          role="list"
          aria-label={copy.title}
        >
          {copy.items.map((item, index) => {
            const key = `${index}-${item.q}`;
            const panelId = `${baseId}-panel-${index}`;
            const isOpen = openKeys.has(key);

            return (
              <div key={key} role="listitem" className="px-4 py-0 sm:px-5">
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`${baseId}-btn-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(key)}
                    className="flex w-full cursor-pointer items-start justify-between gap-3 py-3.5 text-left text-sm font-medium text-navy-900 transition hover:text-sky-800 dark:text-slate-100 dark:hover:text-sky-300 sm:py-4"
                  >
                    <span className="leading-snug">{item.q}</span>
                    <FaqChevron open={isOpen} />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={`${baseId}-btn-${index}`}
                  hidden={!isOpen}
                  className="overflow-hidden pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
