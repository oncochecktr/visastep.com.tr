import Link from "next/link";

type AssessmentComingSoonProps = {
  title: string;
  body: string;
  backHref: string;
  backLabel?: string;
};

export function AssessmentComingSoon({
  title,
  body,
  backHref,
  backLabel = "← Geri",
}: AssessmentComingSoonProps) {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 px-5 py-8 text-center dark:border-slate-800 dark:bg-slate-900/40">
      <p className="text-sm font-semibold text-navy-900 dark:text-slate-50">{title}</p>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {body}
      </p>
      <Link
        href={backHref}
        className="mt-5 inline-block text-sm font-medium text-sky-700 underline underline-offset-2 dark:text-sky-400"
      >
        {backLabel}
      </Link>
    </div>
  );
}
