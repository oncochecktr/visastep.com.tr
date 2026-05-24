import type { SnapshotFeeRow } from "../../../models/source-definition";

/** VFS Austria/Turkey one-pager — turizm (Schengen C) snapshot. */
export const vfsAustriaTurkeyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 6–12 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  {
    visa_type: "VFS hizmet bedeli (VAC başvurusu)",
    amount: 19.47,
    currency: "EUR",
  },
];
