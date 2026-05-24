import type { HomeCopy } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { homeBtnWhatsAppClass, homeSectionClass, homeSectionInnerClass } from "./home-styles";

type PreEvaluationCopy = HomeCopy["preEvaluation"];

export function PreEvaluationCta({ copy }: { copy: PreEvaluationCopy }) {
  const href = whatsappHref(copy.message);

  return (
    <section
      id="on-degerlendirme"
      className={`${homeSectionClass} border-sky-100/90 bg-gradient-to-r from-sky-50/90 via-white to-emerald-50/40 py-10 dark:border-sky-900/40 dark:from-sky-950/30 dark:via-slate-950 dark:to-emerald-950/15 sm:py-12`}
    >
      <div className={`${homeSectionInnerClass} flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between`}>
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold tracking-tight text-navy-900 sm:text-xl dark:text-slate-50">{copy.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.body}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${homeBtnWhatsAppClass} w-full shrink-0 sm:w-auto sm:min-w-[14rem]`}
        >
          {copy.cta}
        </a>
      </div>
    </section>
  );
}
