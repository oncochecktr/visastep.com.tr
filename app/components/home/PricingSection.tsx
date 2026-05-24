import type { HomeCopy } from "@/lib/locales/home";
import { BulletList } from "./BulletList";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";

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
      className="scroll-mt-20 border-b border-slate-100 bg-white py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.note}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {copy.plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-6 shadow-sm shadow-slate-900/[0.03] dark:border-slate-700 dark:bg-slate-900/50"
            >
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
