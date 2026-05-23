type Props = {
  title: string;
  description: string;
};

export function UsStepPlaceholder({ title, description }: Props) {
  return (
    <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center dark:border-slate-600 dark:bg-slate-800/40">
      <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">{title}</p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{description}</p>
    </div>
  );
}
