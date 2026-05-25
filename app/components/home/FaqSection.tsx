"use client";

import type { HomeCopy } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import { homeHeadingClass, homeSectionClass, homeSectionInnerClass, homeSubheadingClass } from "./home-styles";

type FaqCopy = HomeCopy["faq"];

export function FaqSection({ copy }: { copy: FaqCopy }) {
  const toggleLabel = copy.toggleLabel.replace("{count}", String(copy.items.length));
  const whatsappCta = "whatsappCta" in copy ? copy.whatsappCta : null;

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

        {whatsappCta ? (
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-800/50">
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{whatsappCta.text}</p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{whatsappCta.sub}</p>
            </div>
            <a
              href={whatsappHref(whatsappCta.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              {whatsappCta.btn} →
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
