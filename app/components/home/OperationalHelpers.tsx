import type { HomeCopy } from "@/lib/locales/home";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import { homeSectionClass, homeSectionInnerClass, homeHeadingClass, homeSubheadingClass } from "./home-styles";

type HelpersCopy = HomeCopy["operationalHelpers"];

export function OperationalHelpers({ copy }: { copy: HelpersCopy }) {
  return (
    <section
      id="pratik-ornekler"
      className={`${homeSectionClass} bg-white dark:bg-slate-950`}
      aria-labelledby="operational-helpers-title"
    >
      <div className={homeSectionInnerClass}>
        <h2 id="operational-helpers-title" className={homeHeadingClass}>
          {copy.title}
        </h2>
        <p className={homeSubheadingClass}>{copy.subtitle}</p>

        <DisclosureGroup className="mt-8 max-w-3xl">
          {copy.items.map((item) => (
            <DisclosureItem key={item.title} summary={item.title}>
              <ul className="list-disc space-y-1.5 pl-5">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {item.note ? <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">{item.note}</p> : null}
            </DisclosureItem>
          ))}
        </DisclosureGroup>
      </div>
    </section>
  );
}
