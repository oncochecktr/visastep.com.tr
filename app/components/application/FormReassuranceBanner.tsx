type Props = {
  children: React.ReactNode;
  className?: string;
};

/** Sakinleştirici, profesyonel rehber metni — garanti vaadi içermez. */
export function FormReassuranceBanner({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-xl border border-sky-200/70 bg-sky-50/70 px-4 py-3.5 text-sm leading-relaxed text-sky-950 shadow-sm shadow-sky-900/[0.03] dark:border-sky-800/60 dark:bg-sky-950/30 dark:text-sky-100/95 ${className}`}
      role="note"
    >
      {children}
    </div>
  );
}
