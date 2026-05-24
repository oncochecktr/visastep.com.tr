import type { HomeCopy } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { homeBtnWhatsAppClass, homeSectionClass, homeSectionInnerClass } from "./home-styles";

type PreEvaluationCopy = HomeCopy["preEvaluation"];

export function PreEvaluationCta({ copy }: { copy: PreEvaluationCopy }) {
  const href = whatsappHref(copy.message);

  return (
    <section
      id="on-degerlendirme"
      className={`${homeSectionClass} border-y-2 border-[#25D366]/30 bg-gradient-to-r from-emerald-50 via-white to-sky-50/80 py-10 dark:border-emerald-800/40 dark:from-emerald-950/25 dark:via-slate-950 dark:to-sky-950/20 sm:py-12`}
    >
      <div className={`${homeSectionInnerClass}`}>
        <div className="rounded-2xl border border-emerald-200/80 bg-white/90 p-6 shadow-lg shadow-emerald-900/[0.05] dark:border-emerald-900/40 dark:bg-slate-900/60 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
              {copy.badge}
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-navy-900 sm:text-2xl dark:text-slate-50">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{copy.body}</p>
            {"bullets" in copy && copy.bullets?.length ? (
              <ul className="mt-3 list-none space-y-1">
                {copy.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-emerald-600 dark:text-emerald-400" aria-hidden>
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${homeBtnWhatsAppClass} mt-6 w-full shrink-0 text-base sm:mt-0 sm:w-auto sm:min-w-[16rem] sm:px-8`}
          >
            {copy.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
