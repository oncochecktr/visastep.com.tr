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
    <section className="home-soft-motion relative w-full max-w-full overflow-x-clip border-b border-sky-100 bg-[radial-gradient(circle_at_50%_0%,rgba(186,230,253,0.42),transparent_34%),linear-gradient(180deg,#f8fbff_0%,#ffffff_62%,#f6f9fd_100%)] dark:border-slate-800 dark:bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.16),transparent_36%),linear-gradient(180deg,#0f172a_0%,#020617_72%,#020617_100%)]">
      <DividerBeam />
      <div className="mx-auto w-full max-w-xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:py-20">
        <h2 className="text-[1.75rem] font-semibold leading-[1.2] tracking-tight text-balance text-navy-900 sm:text-4xl lg:text-[2.65rem] dark:text-slate-50">
          {title}
        </h2>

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
