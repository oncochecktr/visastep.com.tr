import type { FeeCountryCatalog } from "@/lib/fees/countries";

/** Harç listesi ülke id → locales `workPermit.countries[].code` (önizleme verisi olanlar) */
export const WORK_PERMIT_DETAILED_FEE_IDS: Record<string, string> = {
  spain: "es",
  germany: "de",
  netherlands: "nl",
  france: "fr",
  belgium: "be",
  austria: "at",
  switzerland: "ch",
};

export const WORK_PERMIT_DETAILED_CODES = new Set(Object.values(WORK_PERMIT_DETAILED_FEE_IDS));

export type WorkPermitListItem = {
  /** Harç listesi ile aynı id (ör. spain, germany, us) */
  id: string;
  label: string;
  hasPreviewData: boolean;
};

/** Harç sayfası sırası: 27 Schengen + ABD */
export function buildWorkPermitCountryList(catalog: FeeCountryCatalog): WorkPermitListItem[] {
  const schengen = catalog.schengen.map((c) => ({
    id: c.id,
    label: c.label,
    hasPreviewData: c.id in WORK_PERMIT_DETAILED_FEE_IDS,
  }));

  return [
    ...schengen,
    {
      id: catalog.us.id,
      label: catalog.us.label,
      hasPreviewData: false,
    },
  ];
}
