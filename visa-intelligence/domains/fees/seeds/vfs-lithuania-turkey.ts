import type { SnapshotFeeRow } from "../../../models/source-definition";

/** VFS Lithuania/Turkey one-pager — turizm / özel ziyaret snapshot. */
export const vfsLithuaniaTurkeyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (18+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 0–18 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  {
    visa_type: "Schengen — indirimli ülkeler pasaportu",
    amount: 35,
    currency: "EUR",
  },
  {
    visa_type: "VFS hizmet bedeli (VAC başvurusu, KDV dahil)",
    amount: 17.9,
    currency: "EUR",
  },
];
