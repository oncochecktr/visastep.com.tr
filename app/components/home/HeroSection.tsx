import Link from "next/link";
import { DividerBeam } from "@/app/components/site/DividerBeam";
import { ChipList } from "@/app/components/ui/ChipList";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import type { HomeCopy } from "@/lib/locales/home";
import {
  homeBtnOutlineClass,
  homeBtnPrimaryClass,
  homeBtnWhatsAppClass,
} from "./home-styles";

type HeroCopy = HomeCopy["hero"];

type HeroSectionProps = {
  brandSubtitle: string;
  copy: HeroCopy;
  fileReviewHref: string;
};

export function HeroSection({ brandSubtitle, copy, fileReviewHref }: HeroSectionProps) {
  const valuePropTitle =
    "valuePropDisclosureTitle" in copy && copy.valuePropDisclosureTitle
      ? copy.valuePropDisclosureTitle
      : "Details";
  const highlightsLabel =
    "highlightsLabel" in copy && copy.highlightsLabel ? copy.highlightsLabel : undefined;
  const detailsTitle =
    "detailsDisclosureTitle" in copy && copy.detailsDisclosureTitle
      ? copy.detailsDisclosureTitle
      : "Platform detayları";
  const fileReviewCta =
    "ctaFileReview" in copy && copy.ctaFileReview ? copy.ctaFileReview : "WhatsApp";

  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 via-white to-white dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
      <DividerBeam />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-12 xl:gap-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wide text-sky-600 dark:text-sky-400">{brandSubtitle}</p>
            <h1 className="mt-3 text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem] dark:text-slate-50">
              {copy.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">{copy.lead}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {copy.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200/90 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/basvuru" className={`${homeBtnPrimaryClass} w-full sm:w-auto`}>
                {copy.ctaPrimary}
              </Link>
              <a
                href={fileReviewHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${homeBtnWhatsAppClass} w-full sm:w-auto`}
              >
                {fileReviewCta}
              </a>
              <a href="#basvurular" className={`${homeBtnOutlineClass} w-full sm:w-auto`}>
                {copy.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="mt-10 lg:mt-2">
            <DisclosureGroup className="max-w-xl lg:ml-auto">
              <DisclosureItem summary={detailsTitle} defaultOpen={false}>
                <div className="space-y-4">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {copy.trustBadgesLabel}
                    </p>
                    <ChipList items={copy.trustBadges} />
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {highlightsLabel}
                    </p>
                    <ChipList items={copy.highlights} />
                  </div>
                  {copy.valueProp ? (
                    <div>
                      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {valuePropTitle}
                      </p>
                      <p className="text-sm leading-relaxed">{copy.valueProp}</p>
                    </div>
                  ) : null}
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500">{copy.disclaimer}</p>
                  <div className="rounded-lg border border-sky-100/80 bg-sky-50/50 px-3.5 py-3 dark:border-sky-900/40 dark:bg-sky-950/20">
                    <p className="text-xs font-semibold uppercase tracking-wide text-sky-800 dark:text-sky-300">
                      {copy.freshNote.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed">{copy.freshNote.body}</p>
                  </div>
                </div>
              </DisclosureItem>
            </DisclosureGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
