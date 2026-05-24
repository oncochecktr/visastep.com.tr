import type { SnapshotFeeRow } from "../../../models/source-definition";

/** Polonya gov.pl — Schengen C tipi vize harçları (Türkiye). */
export const plConsularTurkiyeFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 106, currency: "USD" },
  { visa_type: "Schengen — 6–12 yaş", amount: 53, currency: "USD" },
  { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "USD" },
];
