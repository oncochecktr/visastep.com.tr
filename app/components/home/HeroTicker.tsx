import type { HomeCopy } from "@/lib/locales/home";

type TickerCopy = HomeCopy["heroTicker"];

export function HeroTicker({ copy }: { copy: TickerCopy }) {
  const items = [...copy.items, ...copy.items];

  return (
    <section
      className="relative overflow-hidden border-b border-sky-200/70 bg-gradient-to-r from-navy-900 via-navy-900 to-sky-950 py-2.5 dark:border-sky-900/50 dark:from-slate-950 dark:via-navy-950 dark:to-slate-950"
      aria-label={copy.ariaLabel}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-navy-900 to-transparent dark:from-slate-950" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-sky-950 to-transparent dark:from-slate-950" aria-hidden />

      <div className="hero-ticker-track flex w-max items-center gap-8 whitespace-nowrap px-4">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="inline-flex items-center gap-2 text-sm font-medium text-white/95">
            <span className="font-semibold tabular-nums text-sky-300">{copy.highlight}</span>
            <span className="text-white/40" aria-hidden>
              ·
            </span>
            <span>{item}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
