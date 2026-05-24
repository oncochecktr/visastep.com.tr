import type { SnapshotFeeRow } from "../../../models/source-definition";

/** VFS Denmark/Turkey one-pager — turist (Schengen C) snapshot. */
export const vfsDenmarkTurkeyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 6–11 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — 0–5 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  {
    visa_type: "VFS hizmet bedeli (VAC başvurusu, KDV dahil)",
    amount: 19,
    currency: "EUR",
  },
];
