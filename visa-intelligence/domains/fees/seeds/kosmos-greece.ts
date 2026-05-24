import type { SnapshotFeeRow } from "../../../models/source-definition";

/** Resmi Kosmos ücret sayfasından doğrulanmış snapshot — ana domain Cloudflare engelinde kullanılır. */
export const kosmosGreeceFeeSnapshot: SnapshotFeeRow[] = [
  { visa_type: "Schengen — genel tarife", amount: 90, currency: "EUR" },
  {
    visa_type: "Schengen — indirimli ülkeler pasaportu",
    amount: 35,
    currency: "EUR",
  },
  {
    visa_type: "Schengen — AB/İsviçre eşi (vize muaf, hizmet bedeli ödenir)",
    amount: 0,
    currency: "EUR",
  },
  {
    visa_type: "Schengen — diplomatik/hizmet pasaportu (vize muaf, hizmet bedeli ödenir)",
    amount: 0,
    currency: "EUR",
  },
  {
    visa_type: "Schengen — 0–12 yaş (vize muaf, hizmet bedeli ödenir)",
    amount: 0,
    currency: "EUR",
  },
  { visa_type: "Kosmos vize hizmet bedeli", amount: 1590, currency: "TRY" },
  { visa_type: "Kosmos ulusal vize hizmet bedeli", amount: 1590, currency: "TRY" },
];
