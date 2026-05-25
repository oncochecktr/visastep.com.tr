"use client";

import type { HomeCopy } from "@/lib/locales/home";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import { homeHeadingClass, homeSectionClass, homeSectionInnerClass, homeSubheadingClass } from "./home-styles";

type FaqCopy = HomeCopy["faq"];

export function FaqSection({ copy }: { copy: FaqCopy }) {
  const toggleLabel = copy.toggleLabel.replace("{count}", String(copy.items.length));

  return (
    <section
      id="sss"
      className={`${homeSectionClass} scroll-mt-20 border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50`}
    >
      <div className={`${homeSectionInnerClass} max-w-3xl`}>
        <h2 className={homeHeadingClass}>{copy.title}</h2>
        {copy.subtitle ? <p className={homeSubheadingClass}>{copy.subtitle}</p> : null}

        <DisclosureGroup className="mt-6" aria-label={copy.title}>
          <DisclosureItem summary={toggleLabel}>
            <div className="divide-y divide-slate-200/80 dark:divide-slate-700/80">
              {copy.items.map((item) => (
                <article key={item.q} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-navy-900 dark:text-slate-100">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
                </article>
              ))}
            </div>
          </DisclosureItem>
        </DisclosureGroup>
      </div>
    </section>
  );
}
