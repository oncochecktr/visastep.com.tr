type Props = {
  message: string;
  ctaLabel: string;
  ctaHref: string;
  className?: string;
};

/** Kararsız kalan kullanıcı için kısa, destekleyici yardım çağrısı. */
export function FormHelpNudge({ message, ctaLabel, ctaHref, className = "" }: Props) {
  return (
    <div
      className={`rounded-xl border border-amber-200/80 bg-gradient-to-r from-amber-50/90 to-orange-50/60 px-4 py-3.5 text-sm leading-relaxed text-amber-950 shadow-sm shadow-amber-900/[0.04] dark:border-amber-800/50 dark:from-amber-950/40 dark:to-orange-950/20 dark:text-amber-100/95 ${className}`}
      role="note"
    >
      <p>{message}</p>
      <a
        href={ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2.5 inline-flex min-h-[40px] items-center text-sm font-semibold text-amber-900 underline decoration-amber-600/50 underline-offset-2 hover:text-amber-950 dark:text-amber-200 dark:hover:text-amber-100"
      >
        {ctaLabel} →
      </a>
    </div>
  );
}
