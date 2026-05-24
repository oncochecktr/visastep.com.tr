import type { SnapshotFeeRow } from "../../../models/source-definition";

const AS_VISA_SERVICE_EUR = 25;

function baseSchengenRows(childConsular612: number): SnapshotFeeRow[] {
  return [
    { visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" },
    { visa_type: "Schengen — 6–12 yaş", amount: childConsular612, currency: "EUR" },
    { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
    {
      visa_type: "AS Visa hizmet bedeli (VAC başvurusu, nakit EUR)",
      amount: AS_VISA_SERVICE_EUR,
      currency: "EUR",
    },
    {
      visa_type: "Schengen — kolaylaştırma anlaşması ülkeleri (konsolosluk)",
      amount: 35,
      currency: "EUR",
    },
  ];
}

/** AS Visa — Portekiz Schengen snapshot. */
export const asVisaPortugalFeeSnapshot: SnapshotFeeRow[] = baseSchengenRows(45);

/** AS Visa — Macaristan Schengen snapshot (6–12 yaş konsolosluk harcı yok). */
export const asVisaHungaryFeeSnapshot: SnapshotFeeRow[] = baseSchengenRows(0);

/** AS Visa — Slovenya Schengen snapshot. */
export const asVisaSloveniaFeeSnapshot: SnapshotFeeRow[] = baseSchengenRows(45);

export function asVisaSchengenFeeSnapshotForCountry(country: string): SnapshotFeeRow[] {
  if (country === "hungary") return asVisaHungaryFeeSnapshot;
  if (country === "slovenia") return asVisaSloveniaFeeSnapshot;
  return asVisaPortugalFeeSnapshot;
}
