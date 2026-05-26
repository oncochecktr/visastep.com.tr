import type { ReactNode } from "react";

export const COMMERCE_BADGES = [
  "Business Visa",
  "Exhibitor Access",
  "Invitation Possible",
] as const;

/** Schengen ticari başvuru — fuar ziyaretçisi / yolcu formu */
export const FAIR_TRAVELER_FORM_HREF = "/basvuru/schengen?amac=ticari";
export const FAIR_TRAVELER_FORM_LABEL = "Traveler visa form";

/** Unlock kutusu — ticari fayda (neden doldurmalı) */
export const UNLOCK_BENEFITS = [
  "Organizer participation contact",
  "Business inquiry access",
  "Exhibitor participation details",
] as const;

export function parseSectorBadges(sector: string | null, max = 2): string[] {
  if (!sector) return [];
  return sector
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, max);
}

export function Badge({
  children,
  variant = "neutral",
}: {
  children: ReactNode;
  variant?: "neutral" | "commerce" | "organizer";
}) {
  const base = "inline-flex rounded-md px-2 py-0.5 text-[0.65rem] font-medium leading-snug";
  const styles =
    variant === "commerce"
      ? "border border-emerald-200/90 bg-emerald-50/80 text-emerald-900"
      : variant === "organizer"
        ? "border border-sky-200/90 bg-sky-50/90 text-sky-900"
        : "border border-slate-200/90 bg-slate-50 text-slate-600";
  return <span className={`${base} ${styles}`}>{children}</span>;
}

export const filterSelectClass =
  "w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800";
