import type { SnapshotFeeRow } from "../../../models/source-definition";

/** NetherlandsWorldwide consular fees — Visa bölümü (2026). */
export const nlConsularTurkiyeFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  { visa_type: "Schengen — 6–11 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
  {
    visa_type: "Schengen — indirimli tarife (Ermenistan, Azerbaycan, Belarus)",
    amount: 35,
    currency: "EUR",
  },
  { visa_type: "Havalimanı transit — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  { visa_type: "Havalimanı transit — 6–11 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Havalimanı transit vizesi", amount: 90, currency: "EUR" },
  { visa_type: "Giriş vizesi — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
  { visa_type: "Giriş vizesi — 6–11 yaş", amount: 45, currency: "EUR" },
  { visa_type: "Giriş vizesi", amount: 90, currency: "EUR" },
];
