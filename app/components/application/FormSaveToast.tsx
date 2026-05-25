type Props = {
  visible: boolean;
  label: string;
};

/** Form akışından bağımsız, sabit konumda taslak kayıt bildirimi. */
export function FormSaveToast({ visible, label }: Props) {
  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-20 right-4 z-[60] flex max-w-[min(18rem,calc(100vw-2rem))] items-center gap-2 rounded-xl border border-emerald-200/80 bg-white/95 px-3.5 py-2.5 text-xs font-medium text-emerald-800 shadow-lg shadow-slate-900/10 backdrop-blur-sm dark:border-emerald-800/50 dark:bg-slate-900/95 dark:text-emerald-300 sm:bottom-6"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
        aria-hidden
      >
        ✓
      </span>
      <span>{label}</span>
    </div>
  );
}
