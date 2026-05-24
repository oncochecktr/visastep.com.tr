import type { HomeCopy } from "@/lib/locales/home";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import { BulletList } from "./BulletList";
import { homeCardClass, homeHeadingClass, homeSectionClass, homeSectionInnerClass, homeSubheadingClass } from "./home-styles";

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
    <section id="fiyatlar" className={`${homeSectionClass} bg-white dark:bg-slate-950`}>
      <div className={homeSectionInnerClass}>
        <h2 className={homeHeadingClass}>{copy.title}</h2>
        <p className={homeSubheadingClass}>{copy.note}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {copy.plans.map((plan) => (
            <div key={plan.name} className={homeCardClass}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-navy-900 dark:text-slate-100">{plan.name}</h3>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{plan.price}</p>
              </div>
              {"tagline" in plan && plan.tagline ? (
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{plan.tagline}</p>
              ) : null}
              <BulletList items={plan.bullets} />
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
