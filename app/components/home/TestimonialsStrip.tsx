import type { HomeCopy } from "@/lib/locales/home";
import { homeSectionClass, homeSectionInnerClass, homeHeadingClass, homeSubheadingClass } from "./home-styles";

type TestimonialsCopy = HomeCopy["testimonials"];

export function TestimonialsStrip({ copy }: { copy: TestimonialsCopy }) {
  return (
    <section className={`${homeSectionClass} bg-slate-50/80 dark:bg-slate-900/30`} aria-labelledby="testimonials-title">
      <div className={homeSectionInnerClass}>
        <h2 id="testimonials-title" className={homeHeadingClass}>
          {copy.title}
        </h2>
        <p className={homeSubheadingClass}>{copy.subtitle}</p>

        <ul className="mt-8 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item) => (
            <li
              key={`${item.name}-${item.context}`}
              className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm shadow-slate-900/[0.03] transition duration-200 hover:border-slate-300/90 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-900/60 dark:hover:border-slate-600"
            >
              {"highlight" in item && item.highlight ? (
                <p className="mb-3 inline-flex w-fit rounded-full bg-sky-50 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-sky-800 dark:bg-sky-950/50 dark:text-sky-300">
                  {item.highlight}
                </p>
              ) : null}
              <p className="flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-700/80">
                <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">{item.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.context}</p>
                {"location" in item && item.location ? (
                  <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                    {item.location}
                    {"year" in item && item.year ? ` · ${item.year}` : ""}
                  </p>
                ) : null}
              </footer>
            </li>
          ))}
        </ul>
        {"footnote" in copy && copy.footnote ? (
          <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-500">{copy.footnote}</p>
        ) : null}
      </div>
    </section>
  );
}
