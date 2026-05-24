import type { SnapshotFeeRow } from "../../../models/source-definition";

/** Resmi iDATA ITA ücret sayfasından doğrulanmış snapshot — Cloudflare engelinde kullanılır. */
export const idataItalyFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — 12+ yaş", amount: 4680, currency: "TRY" },
  { visa_type: "Schengen — 6–12 yaş", amount: 2340, currency: "TRY" },
  { visa_type: "Schengen — 0–6 yaş", amount: 0, currency: "TRY" },
  {
    visa_type: "Schengen (Türk vatandaşı olmayan) — 12+ yaş",
    amount: 4680,
    currency: "TRY",
  },
  {
    visa_type: "Schengen (Türk vatandaşı olmayan) — 6–12 yaş",
    amount: 2340,
    currency: "TRY",
  },
  {
    visa_type: "Schengen (indirimli tarife) — 12+ yaş",
    amount: 1820,
    currency: "TRY",
  },
  {
    visa_type: "Schengen (indirimli tarife) — 6–12 yaş",
    amount: 1820,
    currency: "TRY",
  },
  { visa_type: "Ulusal vize — tüm yaşlar", amount: 6032, currency: "TRY" },
  { visa_type: "Eğitim C (90 gün ve altı) — tüm yaşlar", amount: 0, currency: "TRY" },
  { visa_type: "Eğitim D (90 gün üzeri) — tüm yaşlar", amount: 2600, currency: "TRY" },
  { visa_type: "Schengen — Yeşil Burun Adaları — 18+ yaş", amount: 2351, currency: "TRY" },
  { visa_type: "Schengen — Yeşil Burun Adaları — 12–18 yaş", amount: 1176, currency: "TRY" },
  { visa_type: "Schengen — Yeşil Burun Adaları — 0–12 yaş", amount: 0, currency: "TRY" },
  { visa_type: "iDATA koordinasyon ücreti (tüm vize türleri)", amount: 2101, currency: "TRY" },
];
