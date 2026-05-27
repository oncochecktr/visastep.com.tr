import Link from "next/link";

type AssessmentNavCardProps = {
  href: string;
  title: string;
  description: string;
  badge?: string;
  disabled?: boolean;
  disabledNote?: string;
};

export function AssessmentNavCard({
  href,
  title,
  description,
  badge,
  disabled = false,
  disabledNote = "Yakında",
}: AssessmentNavCardProps) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-semibold text-navy-900 dark:text-slate-50">{title}</h2>
        {badge ? (
          <span className="shrink-0 rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
            {badge}
          </span>
        ) : null}
        {disabled ? (
          <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-400">
            {disabledNote}
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {description}
      </p>
      {!disabled ? (
        <span className="mt-3 inline-block text-sm font-medium text-sky-700 dark:text-sky-400">
          Teste başla →
        </span>
      ) : null}
    </>
  );

  const className =
    "block rounded-2xl border border-slate-200/90 bg-white p-5 transition dark:border-slate-800/90 dark:bg-slate-950/10 " +
    (disabled
      ? "cursor-not-allowed opacity-70"
      : "hover:border-sky-300 hover:shadow-sm dark:hover:border-sky-800");

  if (disabled) {
    return <div className={className}>{inner}</div>;
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
