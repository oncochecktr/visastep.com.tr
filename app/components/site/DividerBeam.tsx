/** İnce çizgi: divider üzerinde soldan sağa akan vurgu */
export function DividerBeam() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px overflow-hidden"
      aria-hidden
    >
      <div className="divider-beam-track absolute inset-y-0 left-0 w-[35%] min-w-[8rem] bg-gradient-to-r from-transparent via-sky-500/90 to-transparent dark:via-sky-400" />
    </div>
  );
}
