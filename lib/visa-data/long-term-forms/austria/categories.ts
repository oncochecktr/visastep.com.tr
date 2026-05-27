import type { LongTermFormRouteType } from "../types";
import type { AustriaOfficialSource } from "@/lib/visa-data/family-reunification/austria/official-sources";
import { AT_FAMILY_REUNIFICATION_SOURCES } from "@/lib/visa-data/family-reunification/austria/official-sources";

export type AustriaLongTermCategory = {
  slug: string;
  order: number;
  label_tr: string;
  label_en: string;
  description_tr: string;
  description_en: string;
  route_type: LongTermFormRouteType | null;
  form_available: boolean;
  official_sources?: AustriaOfficialSource[];
};

export const AUSTRIA_LONG_TERM_CATEGORIES: AustriaLongTermCategory[] = [
  {
    slug: "partner",
    order: 1,
    label_tr: "Evli eş birleşimi — RWR+ başvuru hazırlığı",
    label_en: "Spouse reunification — RWR+ prep",
    description_tr:
      "Türkiye'deki eş konsolosluk/VFS'te şahsen başvurur. Formu VisaStep'te hazırlayın; resmi teslim BMEIA veya VFS üzerinden.",
    description_en: "In-person embassy/VFS — prep on VisaStep.",
    route_type: "family_rwr_plus_at",
    form_available: true,
    official_sources: AT_FAMILY_REUNIFICATION_SOURCES,
  },
];

export function getAustriaLongTermCategory(slug: string): AustriaLongTermCategory | undefined {
  return AUSTRIA_LONG_TERM_CATEGORIES.find((c) => c.slug === slug);
}

export function austriaLongTermCategoryPath(slug: string): string {
  return `/basvuru/uzun-donem/avusturya/${slug}`;
}
