type Props = {
  children: React.ReactNode;
  className?: string;
};

/** Sakinleştirici, profesyonel rehber metni — garanti vaadi içermez. */
export function FormReassuranceBanner({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-md border border-sky-200/90 bg-sky-50/90 px-4 py-3 text-sm leading-relaxed text-sky-950 dark:border-sky-800/80 dark:bg-sky-950/35 dark:text-sky-100/95 ${className}`}
      role="note"
    >
      {children}
    </div>
  );
}
