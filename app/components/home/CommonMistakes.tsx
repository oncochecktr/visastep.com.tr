import type { HomeCopy } from "@/lib/locales/home";

type MistakesCopy = HomeCopy["commonMistakes"];

export function CommonMistakes({ copy }: { copy: MistakesCopy }) {
  return (
    <section id="hatalar" className="scroll-mt-20 border-b border-slate-100 bg-white py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{copy.subtitle}</p>
        {copy.intro ? (
          <p className="mt-4 max-w-2xl rounded-lg border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
            {copy.intro}
          </p>
        ) : null}
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {copy.items.map((item) => (
            <li
              key={item.title}
              className="rounded-lg border border-amber-200/80 bg-amber-50/50 p-5 dark:border-amber-900/40 dark:bg-amber-950/20"
            >
              <h3 className="font-semibold text-navy-900 dark:text-slate-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
