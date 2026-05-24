import type { SnapshotFeeRow } from "../../../models/source-definition";

/** VFS Croatia/Turkey one-pager — turist (Schengen C) snapshot. */
export const vfsCroatiaTurkeyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 6–12 yaş (konsolosluk ücretsiz)", amount: 0, currency: "EUR" },
  { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  {
    visa_type: "Schengen — indirimli ülkeler pasaportu",
    amount: 35,
    currency: "EUR",
  },
  {
    visa_type: "VFS hizmet bedeli (VAC başvurusu, KDV dahil)",
    amount: 28,
    currency: "EUR",
  },
];
