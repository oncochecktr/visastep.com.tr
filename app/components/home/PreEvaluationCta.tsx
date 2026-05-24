import type { HomeCopy } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";

type PreEvaluationCopy = HomeCopy["preEvaluation"];

export function PreEvaluationCta({ copy }: { copy: PreEvaluationCopy }) {
  const href = whatsappHref(copy.message);

  return (
    <section
      id="on-degerlendirme"
      className="scroll-mt-20 border-b border-sky-100/90 bg-gradient-to-r from-sky-50/90 via-white to-sky-50/70 py-10 dark:border-sky-900/40 dark:from-sky-950/30 dark:via-slate-950 dark:to-sky-950/20 sm:py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold text-navy-900 dark:text-slate-50">{copy.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.body}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="touch-manipulation inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-md bg-[#25D366] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#20bd5a] sm:min-w-[12rem]"
        >
          {copy.cta}
        </a>
      </div>
    </section>
  );
}
