import { SCHENGEN_OFFICIAL_FORM_COUNTRIES } from "./countries";
import type { SchengenFormChannel, SchengenFormVerification, SchengenOfficialFormCountry } from "./types";

export type { SchengenFormChannel, SchengenFormVerification, SchengenOfficialFormCountry, OfficialFormLink } from "./types";
export { SCHENGEN_OFFICIAL_FORM_COUNTRIES };

export const SCHENGEN_OFFICIAL_FORM_COUNTRY_IDS = SCHENGEN_OFFICIAL_FORM_COUNTRIES.map((c) => c.id);

export function getSchengenOfficialFormCountry(id: string): SchengenOfficialFormCountry | undefined {
  return SCHENGEN_OFFICIAL_FORM_COUNTRIES.find((c) => c.id === id);
}

export function filterSchengenOfficialForms(opts: {
  channel?: SchengenFormChannel | "all";
  verification?: SchengenFormVerification | "all";
  query?: string;
}): SchengenOfficialFormCountry[] {
  const q = opts.query?.trim().toLowerCase() ?? "";
  return SCHENGEN_OFFICIAL_FORM_COUNTRIES.filter((c) => {
    if (opts.channel && opts.channel !== "all" && c.channel !== opts.channel) return false;
    if (opts.verification && opts.verification !== "all" && c.verification !== opts.verification) return false;
    if (q && !c.label_tr.toLowerCase().includes(q) && !c.id.includes(q)) return false;
    return true;
  });
}

export const CHANNEL_LABELS_TR: Record<SchengenFormChannel, string> = {
  online_required: "Online zorunlu",
  offline_ok: "PDF / offline mümkün",
  hybrid: "Karma (online + PDF/merkez)",
};

export const VERIFICATION_LABELS_TR: Record<SchengenFormVerification, string> = {
  verified: "Resmi kaynak doğrulandı",
  partial: "Kısmen — VFS/operatör; form linki ekleniyor",
  pending: "Doğrulama bekliyor",
};
