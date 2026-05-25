import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import type { HomeCopy } from "@/lib/locales/home";
import { homeSectionClass, homeSectionInnerClass } from "./home-styles";

type TransparencyCopy = HomeCopy["transparency"];

export function TransparencyStrip({ copy }: { copy: TransparencyCopy }) {
  return (
    <section
      className={`${homeSectionClass} border-slate-200 bg-white py-6 dark:border-slate-800 dark:bg-slate-950 sm:py-8`}
      aria-labelledby="transparency-title"
    >
      <div className={homeSectionInnerClass}>
        <DisclosureGroup className="mx-auto max-w-3xl">
          <DisclosureItem
            defaultOpen={false}
            summary={
              <span id="transparency-title" className="block text-left">
                <span className="text-base font-semibold text-navy-900 dark:text-slate-50 sm:text-lg">
                  {copy.title}
                </span>
                <span className="mt-1 block text-xs font-normal leading-snug text-slate-500 dark:text-slate-400">
                  {copy.subtitle}
                </span>
              </span>
            }
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                  {copy.weDoTitle}
                </p>
                <ul className="mt-3 list-none space-y-2">
                  {copy.weDo.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <span className="mt-0.5 text-emerald-600 dark:text-emerald-400" aria-hidden>
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 dark:border-slate-700 dark:bg-slate-900/40">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                  {copy.weDontTitle}
                </p>
                <ul className="mt-3 list-none space-y-2">
                  {copy.weDont.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="mt-0.5 text-slate-400" aria-hidden>
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </DisclosureItem>
        </DisclosureGroup>
      </div>
    </section>
  );
}
