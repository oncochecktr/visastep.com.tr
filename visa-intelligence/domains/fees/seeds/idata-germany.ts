import type { SnapshotFeeRow } from "../../../models/source-definition";

/** Resmi iDATA DE ücret sayfasından doğrulanmış snapshot — Cloudflare engelinde kullanılır. */
export const idataGermanyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — T.C. vatandaşı — 12+ yaş", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — T.C. vatandaşı — 6–12 yaş", amount: 0, currency: "EUR" },
  { visa_type: "Schengen — T.C. vatandaşı — 0–6 yaş", amount: 0, currency: "EUR" },
  { visa_type: "Schengen — T.C. vatandaşı harici — 12+ yaş", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — T.C. vatandaşı harici — 6–12 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — Diğer ülkeler vatandaşı — 12+ yaş", amount: 35, currency: "EUR" },
  { visa_type: "Schengen — Diğer ülkeler vatandaşı — 6–12 yaş", amount: 35, currency: "EUR" },
  { visa_type: "Schengen — Yeşil Burun Adaları — 18+ yaş", amount: 67.5, currency: "EUR" },
  { visa_type: "Schengen — Yeşil Burun Adaları — 12–18 yaş", amount: 33.75, currency: "EUR" },
  { visa_type: "iDATA hizmet bedeli — 6+ yaş", amount: 2118, currency: "TRY" },
  { visa_type: "iDATA hizmet bedeli — 0–6 yaş", amount: 0, currency: "TRY" },
];
