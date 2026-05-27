import type { LongTermFormRouteType } from "../types";
import type { SwitzerlandOfficialSource } from "@/lib/visa-data/family-reunification/switzerland/official-sources";
import { CH_FAMILY_REUNIFICATION_SOURCES } from "@/lib/visa-data/family-reunification/switzerland/official-sources";

export type SwitzerlandLongTermCategory = {
  slug: string;
  order: number;
  label_tr: string;
  label_en: string;
  description_tr: string;
  description_en: string;
  route_type: LongTermFormRouteType | null;
  form_available: boolean;
  official_sources?: SwitzerlandOfficialSource[];
};

export const SWITZERLAND_LONG_TERM_CATEGORIES: SwitzerlandLongTermCategory[] = [
  {
    slug: "partner",
    order: 1,
    label_tr: "Evli eş birleşimi — SEM başvuru hazırlığı",
    label_en: "Spouse reunification — SEM prep",
    description_tr:
      "Türkiye'deki eş büyükelçilik/VFS'te şahsen başvurur. Formu VisaStep'te hazırlayın; karar kanton göç makamında.",
    description_en: "In-person embassy/VFS — prep on VisaStep.",
    route_type: "family_sem_ch",
    form_available: true,
    official_sources: CH_FAMILY_REUNIFICATION_SOURCES,
  },
];

export function getSwitzerlandLongTermCategory(
  slug: string,
): SwitzerlandLongTermCategory | undefined {
  return SWITZERLAND_LONG_TERM_CATEGORIES.find((c) => c.slug === slug);
}

export function switzerlandLongTermCategoryPath(slug: string): string {
  return `/basvuru/uzun-donem/isvicre/${slug}`;
}
