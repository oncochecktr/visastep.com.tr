import Link from "next/link";
import type { HomeCopy } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import { BulletList } from "./BulletList";
import { homeBtnPrimaryClass, homeCardClass, homeHeadingClass, homeSectionClass, homeSectionInnerClass, homeSubheadingClass } from "./home-styles";

type PricingCopy = HomeCopy["pricing"];

export function PricingSection({ copy }: { copy: PricingCopy }) {
  const titles =
    "disclosureTitles" in copy && copy.disclosureTitles
      ? copy.disclosureTitles
      : {
          feeNote: "Fees",
          sensitiveDocsNote: "Data & documents",
          evaluationNote: "Initial review",
        };

  const extraNotes: { key: keyof typeof titles; body: string | undefined }[] = [
    { key: "feeNote", body: copy.feeNote },
    { key: "sensitiveDocsNote", body: "sensitiveDocsNote" in copy ? copy.sensitiveDocsNote : undefined },
    { key: "evaluationNote", body: "evaluationNote" in copy ? copy.evaluationNote : undefined },
  ];

  return (
    <section
      id="fiyatlar"
      className={`${homeSectionClass} bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_55%,#f6f8fb_100%)] dark:bg-[linear-gradient(180deg,#020617_0%,#07111f_54%,#020617_100%)]`}
    >
      <div className={homeSectionInnerClass}>
        <h2 className={homeHeadingClass}>{copy.title}</h2>
        <p className={homeSubheadingClass}>{copy.note}</p>

        {"currentFeesCta" in copy && copy.currentFeesCta ? (
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-sky-200/80 bg-sky-50/75 p-5 shadow-sm shadow-sky-950/[0.03] sm:flex-row sm:items-center sm:justify-between dark:border-sky-800/50 dark:bg-sky-950/25 dark:shadow-none">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {"currentFeesNote" in copy && copy.currentFeesNote ? copy.currentFeesNote : copy.feeNote}
            </p>
            <Link href="/guncel-harclar" className={`${homeBtnPrimaryClass} shrink-0 text-center`}>
              {copy.currentFeesCta}
            </Link>
          </div>
        ) : null}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {copy.plans.map((plan) => (
            <div key={plan.name} className={`${homeCardClass} relative`}>
              {"badge" in plan && plan.badge ? (
                <span className="absolute -top-3 left-4 rounded-full bg-sky-600 px-3 py-0.5 text-xs font-semibold text-white dark:bg-sky-500">
                  {plan.badge}
                </span>
              ) : null}

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-navy-900 dark:text-slate-100">{plan.name}</h3>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{plan.price}</p>
              </div>
              {"tagline" in plan && plan.tagline ? (
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{plan.tagline}</p>
              ) : null}
              <BulletList items={plan.bullets} />

              {"cta" in plan && plan.cta ? (
                <a
                  href={whatsappHref(`Merhaba, ${plan.name} hakkında bilgi almak istiyorum.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50/60 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {plan.cta} →
                </a>
              ) : null}
            </div>
          ))}
        </div>

        {extraNotes.some((n) => n.body) ? (
          <DisclosureGroup className="mt-8 max-w-2xl">
            {extraNotes.map(
              (note) =>
                note.body ? (
                  <DisclosureItem key={note.key} summary={titles[note.key]}>
                    {note.body}
                  </DisclosureItem>
                ) : null,
            )}
          </DisclosureGroup>
        ) : null}
      </div>
    </section>
  );
}
