import type { SnapshotFeeRow } from "../../../models/source-definition";

/** BLS Slovakia Istanbul — schengen_tourism.php snapshot. */
export const blsSlovakiaTurkeyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 6–12 yaş (Türk vatandaşı olmayan)", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — 0–6 yaş / TR 0–18 (muafiyet)", amount: 0, currency: "EUR" },
  {
    visa_type: "Schengen — indirimli ülkeler pasaportu",
    amount: 35,
    currency: "EUR",
  },
  {
    visa_type: "BLS hizmet bedeli (VAC başvurusu, KDV dahil)",
    amount: 16.9,
    currency: "EUR",
  },
];
