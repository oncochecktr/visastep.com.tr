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
  const proofBullets = "proofBullets" in copy && copy.proofBullets ? copy.proofBullets : [];
  const tags = "tags" in copy && Array.isArray(copy.tags) ? copy.tags : [];

  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 via-white to-white dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
      <DividerBeam />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-start lg:gap-10 xl:gap-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wide text-sky-600 dark:text-sky-400">
              {brandSubtitle}
            </p>
            <h1 className="mt-3 text-[1.75rem] font-semibold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.65rem] dark:text-slate-50">
              {copy.title}
            </h1>
            <div
              data-tour="tour-hero-process"
              className="rounded-xl ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-950"
            >
              <p className="mt-4 text-base font-medium leading-relaxed text-navy-800 sm:text-lg dark:text-slate-200">
                {copy.promise}
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">{copy.lead}</p>
            </div>

            {proofBullets.length > 0 ? (
              <ul className="mt-4 flex list-none flex-col gap-2 sm:flex-row sm:flex-wrap">
                {proofBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <span className="text-emerald-600 dark:text-emerald-400" aria-hidden>
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}

            {tags.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200/90 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-8 flex flex-col gap-3">
              <a
                data-tour="tour-cta-file-review"
                href={fileReviewHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${homeBtnWhatsAppClass} w-full text-base sm:w-auto sm:px-8`}
              >
                {fileReviewCta}
              </a>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  data-tour="tour-cta-form"
                  href="/basvuru"
                  className={`${homeBtnPrimaryClass} w-full sm:w-auto`}
                >
                  {copy.ctaPrimary}
                </Link>
                <a
                  data-tour="tour-cta-applications"
                  href="#basvurular"
                  className={`${homeBtnOutlineClass} w-full sm:w-auto`}
                >
                  {copy.ctaSecondary}
                </a>
                {"ctaPetitionCenter" in copy && copy.ctaPetitionCenter ? (
                  <Link
                    data-tour="tour-cta-dilekce"
                    href="/dilekce-merkezi/olustur"
                    className={`${homeBtnOutlineClass} w-full border-emerald-300 text-emerald-950 hover:border-emerald-500 hover:bg-emerald-50 sm:w-auto dark:border-emerald-800 dark:text-emerald-200 dark:hover:border-emerald-600 dark:hover:bg-emerald-950/40`}
                  >
                    {copy.ctaPetitionCenter}
                  </Link>
                ) : null}
                {"ctaCurrentFees" in copy && copy.ctaCurrentFees ? (
                  <Link
                    data-tour="tour-cta-fees"
                    href="/guncel-harclar"
                    className={`${homeBtnOutlineClass} w-full border-sky-300 text-sky-900 hover:border-sky-500 hover:bg-sky-50 sm:w-auto dark:border-sky-700 dark:text-sky-200 dark:hover:border-sky-500 dark:hover:bg-sky-950/40`}
                  >
                    {copy.ctaCurrentFees}
                  </Link>
                ) : null}
              </div>
              {"ctaFileReviewHint" in copy && copy.ctaFileReviewHint ? (
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500">{copy.ctaFileReviewHint}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-10 lg:mt-0">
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
