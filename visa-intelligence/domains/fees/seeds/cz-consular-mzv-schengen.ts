import type { SnapshotFeeRow } from "../../../models/source-definition";

/** Czech MFA — standart Schengen harçları (2026). */
export const czConsularMzvSchengenFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  { visa_type: "Schengen — 6–11 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
];
