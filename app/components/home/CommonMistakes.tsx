import type { HomeCopy } from "@/lib/locales/home";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";
import { homeHeadingClass, homeSectionClass, homeSectionInnerClass, homeSubheadingClass } from "./home-styles";

type MistakesCopy = HomeCopy["commonMistakes"];

export function CommonMistakes({ copy }: { copy: MistakesCopy }) {
  const introTitle =
    "introDisclosureTitle" in copy && copy.introDisclosureTitle ? copy.introDisclosureTitle : "Note";

  return (
    <section
      id="hatalar"
      className={`${homeSectionClass} bg-[linear-gradient(180deg,#fffafa_0%,#ffffff_58%,#f8fafc_100%)] py-12 dark:bg-[linear-gradient(180deg,#020617_0%,#120f14_56%,#020617_100%)] sm:py-14`}
    >
      <div className={homeSectionInnerClass}>
        <h2 className={homeHeadingClass}>{copy.title}</h2>
        <p className={homeSubheadingClass}>{copy.subtitle}</p>

        <DisclosureGroup className="mt-6 max-w-3xl">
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
