import type { LongTermFormRouteType } from "../types";
import type { FranceOfficialSource } from "@/lib/visa-data/family-reunification/france/official-sources";
import { FR_FAMILY_REUNIFICATION_SOURCES } from "@/lib/visa-data/family-reunification/france/official-sources";

export type FranceLongTermCategory = {
  slug: string;
  order: number;
  label_tr: string;
  label_en: string;
  description_tr: string;
  description_en: string;
  route_type: LongTermFormRouteType | null;
  form_available: boolean;
  official_sources?: FranceOfficialSource[];
};

/** Fransa uzun dönem — aile birleşimi kategorileri */
export const FRANCE_LONG_TERM_CATEGORIES: FranceLongTermCategory[] = [
  {
    slug: "partner",
    order: 1,
    label_tr: "Evli eş birleşimi — Cerfa 11436 (OFII)",
    label_en: "Spouse reunification — Cerfa 11436 (OFII)",
    description_tr:
      "Fransa'da oturma belgeli eş (18+ ay ikamet) Türkiye'deki eşi ve çocukları için regroupement familial başvurusu. Formu VisaStep'te hazırlayın; onaylı özet ile Service Public / OFII'ye aktarın.",
    description_en: "Sponsor in France files Cerfa 11436 — prep on VisaStep, submit via official channels.",
    route_type: "family_ofii_11436",
    form_available: true,
    official_sources: FR_FAMILY_REUNIFICATION_SOURCES,
  },
  {
    slug: "france-visas-es",
    order: 2,
    label_tr: "Türkiye'deki eş — France-Visas uzun süreli vize",
    label_en: "Spouse in Turkey — France-Visas long-stay",
    description_tr:
      "OFII dosya alındı veya valilik onayı sonrası eşin France-Visas başvurusu. Resmi portal üzerinden; rehberli hazırlık yakında.",
    description_en: "Long-stay visa after OFII — official France-Visas portal.",
    route_type: null,
    form_available: false,
  },
];

export function getFranceLongTermCategory(slug: string): FranceLongTermCategory | undefined {
  return FRANCE_LONG_TERM_CATEGORIES.find((c) => c.slug === slug);
}

export function franceLongTermCategoryPath(slug: string): string {
  return `/basvuru/uzun-donem/fransa/${slug}`;
}
