import type { SnapshotFeeRow } from "../../../models/source-definition";

/** VFS Latvia/Turkey one-pager — turist (Schengen C) snapshot. */
export const vfsLatviaTurkeyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 6–11 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — 0–5 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  {
    visa_type: "Schengen — indirimli ülkeler pasaportu",
    amount: 35,
    currency: "EUR",
  },
  {
    visa_type: "VFS hizmet bedeli (ilk biyometrik başvuru)",
    amount: 25.5,
    currency: "EUR",
  },
  {
    visa_type: "VFS hizmet bedeli (biyometri daha önce alınmış)",
    amount: 24.5,
    currency: "EUR",
  },
];
