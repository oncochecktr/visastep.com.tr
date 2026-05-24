import Link from "next/link";
import { DividerBeam } from "@/app/components/site/DividerBeam";
import { ChipList } from "@/app/components/ui/ChipList";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import type { HomeCopy } from "@/lib/locales/home";
import { HeroTrustRow } from "./HeroTrustRow";

type HeroCopy = HomeCopy["hero"];

type HeroSectionProps = {
  brandSubtitle: string;
  copy: HeroCopy;
  waStartHref: string;
  whatsappLabel: string;
};

export function HeroSection({ brandSubtitle, copy, waStartHref, whatsappLabel }: HeroSectionProps) {
  const valuePropTitle =
    "valuePropDisclosureTitle" in copy && copy.valuePropDisclosureTitle
      ? copy.valuePropDisclosureTitle
      : "Details";
  const highlightsLabel =
    "highlightsLabel" in copy && copy.highlightsLabel ? copy.highlightsLabel : undefined;

  return (
    <section className="relative border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
      <DividerBeam />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-wide text-sky-600 dark:text-sky-400">{brandSubtitle}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.5rem] lg:leading-tight dark:text-slate-50">
            {copy.title}
          </h1>
          <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">{copy.lead}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {copy.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>

          <ChipList items={copy.highlights} label={highlightsLabel} className="mt-6" />

          <p className="mt-5 text-xs text-slate-500 dark:text-slate-500">{copy.disclaimer}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch">
            <Link
              href="/basvuru"
              className="touch-manipulation inline-flex min-h-[48px] items-center justify-center rounded-md bg-navy-900 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-navy-800 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              {copy.ctaPrimary}
            </Link>
            <a
              href={waStartHref}
              target="_blank"
              rel="noopener noreferrer"
              className="touch-manipulation inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#25D366] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#20bd5a]"
            >
              {whatsappLabel}
            </a>
            <a
              href="#basvurular"
              className="touch-manipulation inline-flex min-h-[48px] items-center justify-center rounded-md border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </div>

        {copy.valueProp ? (
          <DisclosureGroup className="mt-10 max-w-3xl">
            <DisclosureItem summary={valuePropTitle}>{copy.valueProp}</DisclosureItem>
          </DisclosureGroup>
        ) : null}

        <HeroTrustRow
          badges={copy.trustBadges}
          badgesLabel={copy.trustBadgesLabel}
          freshNote={copy.freshNote}
        />
      </div>
    </section>
  );
}
