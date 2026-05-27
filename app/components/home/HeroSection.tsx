import Link from "next/link";
import { DividerBeam } from "@/app/components/site/DividerBeam";
import type { HomeCopy } from "@/lib/locales/home";
import { homeBtnPrimaryClass } from "./home-styles";

type HeroCopy = HomeCopy["hero"];

type HeroSectionProps = {
  copy: HeroCopy;
};

export function HeroSection({ copy }: HeroSectionProps) {
  const title =
    "title" in copy && copy.title ? copy.title : "Vize başvurusunda ret alır mısınız?";
  const subtitleLines =
    "subtitleLines" in copy && Array.isArray(copy.subtitleLines) && copy.subtitleLines.length > 0
      ? copy.subtitleLines
      : [copy.promise, copy.lead].filter(Boolean);
  const ctaAnalysis =
    "ctaAnalysis" in copy && copy.ctaAnalysis ? copy.ctaAnalysis : "Ücretsiz analiz başlat";
  const ctaAnalysisHref =
    "ctaAnalysisHref" in copy && copy.ctaAnalysisHref ? copy.ctaAnalysisHref : "/degerlendirme";
  const trustLine = "trustLine" in copy && copy.trustLine ? copy.trustLine : null;
  const howItWorksLabel =
    "howItWorksLabel" in copy && copy.howItWorksLabel ? copy.howItWorksLabel : null;
  const howItWorksHref =
    "howItWorksHref" in copy && copy.howItWorksHref ? copy.howItWorksHref : "#surec";

  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 via-white to-white dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
      <DividerBeam />
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:py-24">
        <h1 className="min-h-[2.65rem] text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-navy-900 sm:min-h-[2.85rem] sm:text-4xl lg:min-h-[3.15rem] lg:text-[2.75rem] dark:text-slate-50">
          {title}
        </h1>

        <div
          data-tour="tour-hero-process"
          className="mx-auto mt-5 max-w-lg space-y-1 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
        >
          {subtitleLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="mt-9">
          <Link
            data-tour="tour-cta-analysis"
            href={ctaAnalysisHref}
            className={`${homeBtnPrimaryClass} w-full px-10 text-base sm:w-auto`}
          >
            {ctaAnalysis} →
          </Link>
        </div>

        {trustLine ? (
          <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{trustLine}</p>
        ) : null}

        {howItWorksLabel ? (
          <p className="mt-4">
            <a
              href={howItWorksHref}
              className="text-xs font-medium text-sky-700 underline decoration-sky-600/35 underline-offset-2 transition hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            >
              {howItWorksLabel}
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
