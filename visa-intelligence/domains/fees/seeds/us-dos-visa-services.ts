import type { SnapshotFeeRow } from "../../../models/source-definition";

/** US DoS — nonimmigrant visa application processing fees (MRV) snapshot. */
export const usDosVisaServicesFeeSnapshot: SnapshotFeeRow[] = [
  {
    visa_type: "Nonimmigrant MRV — petition gerektirmeyen (B1/B2, F1, M1, J1, vb.)",
    amount: 185,
    currency: "USD",
  },
  {
    visa_type: "Nonimmigrant MRV — petition gerektiren (H, L, O, P, Q, R)",
    amount: 205,
    currency: "USD",
  },
  {
    visa_type: "Nonimmigrant MRV — E (Treaty Trader/Investor)",
    amount: 315,
    currency: "USD",
  },
  {
    visa_type: "Nonimmigrant MRV — K (nişanlı / ABD vatandaşı eşi)",
    amount: 265,
    currency: "USD",
  },
];
