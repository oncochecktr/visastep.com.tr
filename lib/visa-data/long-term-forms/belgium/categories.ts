import type { LongTermFormRouteType } from "../types";
import type { BelgiumOfficialSource } from "@/lib/visa-data/family-reunification/belgium/official-sources";
import { BE_FAMILY_REUNIFICATION_SOURCES } from "@/lib/visa-data/family-reunification/belgium/official-sources";

export type BelgiumLongTermCategory = {
  slug: string;
  order: number;
  label_tr: string;
  label_en: string;
  description_tr: string;
  description_en: string;
  route_type: LongTermFormRouteType | null;
  form_available: boolean;
  official_sources?: BelgiumOfficialSource[];
};

export const BELGIUM_LONG_TERM_CATEGORIES: BelgiumLongTermCategory[] = [
  {
    slug: "partner",
    order: 1,
    label_tr: "Evli eş birleşimi — Visa On Web (Visa D)",
    label_en: "Spouse reunification — Visa On Web",
    description_tr:
      "Türkiye'deki eş Visa D (uzun süreli) başvurusu. Formu VisaStep'te hazırlayın; resmi gönderim visaonweb.diplomatie.be ve VFS üzerinden.",
    description_en: "Long-stay Visa D — prep on VisaStep, submit via VOW and VFS.",
    route_type: "family_vow_d",
    form_available: true,
    official_sources: BE_FAMILY_REUNIFICATION_SOURCES,
  },
];

export function getBelgiumLongTermCategory(slug: string): BelgiumLongTermCategory | undefined {
  return BELGIUM_LONG_TERM_CATEGORIES.find((c) => c.slug === slug);
}

export function belgiumLongTermCategoryPath(slug: string): string {
  return `/basvuru/uzun-donem/belcika/${slug}`;
}
