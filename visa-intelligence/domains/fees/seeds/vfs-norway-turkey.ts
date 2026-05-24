import type { SnapshotFeeRow } from "../../../models/source-definition";

/** VFS Norway/Turkey one-pager — turist (Schengen C) snapshot. */
export const vfsNorwayTurkeyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 6–12 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  {
    visa_type: "Schengen — indirimli ülkeler pasaportu",
    amount: 35,
    currency: "EUR",
  },
  {
    visa_type: "VFS hizmet bedeli (VAC başvurusu)",
    amount: 10,
    currency: "EUR",
  },
];
