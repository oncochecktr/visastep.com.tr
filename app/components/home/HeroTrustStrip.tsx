import type { HomeCopy } from "@/lib/locales/home";
import { ProtectedEmail } from "@/app/components/site/ProtectedEmail";
import { IconChat, IconForm, IconGlobe, IconShield } from "./HomeIcons";

type TrustStripCopy = HomeCopy["trustStrip"];
type TrustStripItem = TrustStripCopy["items"][number];

const TRUST_ICONS = [IconShield, IconForm, IconChat, IconGlobe] as const;

function TrustStripCell({ item, index }: { item: TrustStripItem; index: number }) {
  const Icon = TRUST_ICONS[index] ?? IconShield;
  const emailLabel = "emailLabel" in item && item.emailLabel ? item.emailLabel : null;

  return (
    <div className="flex min-w-0 flex-col items-center bg-white px-3 py-4 text-center sm:px-4 sm:py-5 dark:bg-slate-950">
      <span
        className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/[0.06] text-navy-900 dark:bg-sky-500/15 dark:text-sky-300"
        aria-hidden
      >
        <Icon className="h-5 w-5" />
      </span>
      <p className="text-sm font-semibold tracking-tight text-navy-900 dark:text-slate-50">{item.label}</p>
      <p className="mt-1 max-w-[14rem] text-xs leading-snug text-slate-500 dark:text-slate-400">{item.desc}</p>
      {emailLabel ? (
        <span className="mt-2 inline-block">
          <ProtectedEmail
            className="text-xs font-semibold text-sky-700 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            label={`${emailLabel} →`}
          />
        </span>
      ) : null}
    </div>
  );
}

export function HeroTrustStrip({ copy }: { copy: TrustStripCopy }) {
  return (
    <section
      className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50/95 via-white to-white py-6 dark:border-slate-800 dark:from-slate-900/80 dark:via-slate-950 dark:to-slate-950 sm:py-8"
      aria-label={copy.ariaLabel}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {"eyebrow" in copy && copy.eyebrow ? (
          <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 sm:mb-5">
            {copy.eyebrow}
          </p>
        ) : null}

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-200/70 shadow-sm shadow-slate-900/[0.03] dark:border-slate-700/80 dark:bg-slate-700/40 dark:shadow-none lg:grid-cols-4">
          {copy.items.map((item, index) => (
            <TrustStripCell key={item.label} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
