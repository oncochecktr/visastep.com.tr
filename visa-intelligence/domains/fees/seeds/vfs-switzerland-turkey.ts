import type { SnapshotFeeRow } from "../../../models/source-definition";

/** VFS Switzerland/Turkey one-pager — turizm (Schengen C) snapshot. */
export const vfsSwitzerlandTurkeyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 6–12 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  {
    visa_type: "VFS hizmet bedeli (randevu sırasında, online)",
    amount: 1655,
    currency: "TRY",
  },
];
