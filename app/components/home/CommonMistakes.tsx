import type { HomeCopy } from "@/lib/locales/home";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";

type MistakesCopy = HomeCopy["commonMistakes"];

export function CommonMistakes({ copy }: { copy: MistakesCopy }) {
  const introTitle =
    "introDisclosureTitle" in copy && copy.introDisclosureTitle ? copy.introDisclosureTitle : "Note";

  return (
    <section id="hatalar" className="scroll-mt-20 border-b border-slate-100 bg-white py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{copy.subtitle}</p>

        <DisclosureGroup className="mt-8 max-w-3xl">
          {copy.intro ? <DisclosureItem summary={introTitle}>{copy.intro}</DisclosureItem> : null}
          {copy.items.map((item) => (
            <DisclosureItem key={item.title} summary={item.title}>
              {item.body}
            </DisclosureItem>
          ))}
        </DisclosureGroup>
      </div>
    </section>
  );
}
