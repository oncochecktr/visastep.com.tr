import type { LongTermFormRouteType } from "../types";
import type { NetherlandsOfficialSource } from "./official-sources";
import { NL_FORM_9511_SOURCES } from "./official-sources";

export type NetherlandsLongTermCategory = {
  slug: string;
  order: number;
  label_tr: string;
  label_en: string;
  description_tr: string;
  description_en: string;
  route_type: LongTermFormRouteType | null;
  /** Form paketi hazır mı */
  form_available: boolean;
  /** Resmi IND rota kodu (dokümantasyon) */
  ind_route_note?: string;
  /** Resmi PDF / IND sayfa linkleri (kart altında) */
  official_sources?: NetherlandsOfficialSource[];
};

/** Hollanda uzun dönem — aile / oturum kategorileri (IND) */
export const NETHERLANDS_LONG_TERM_CATEGORIES: NetherlandsLongTermCategory[] = [
  {
    slug: "partner",
    order: 1,
    label_tr: "Evli eş birleşimi (Türkiye'den başvuru)",
    label_en: "Residence permit for partner",
    description_tr:
      "Yasal evlilik: eşiniz Hollanda'da yaşıyor, siz Türkiye'den başvuruyorsunuz. Önce büyükelçilikte MVV randevusu, sonra Form 9511 ile IND'ye evrak. Nişanlı veya evlilik dışı birliktelik bu rota değil.",
    description_en: "Married or registered partnership — Form 9511 (MVV + residence permit).",
    route_type: "family_mvv_9511",
    form_available: true,
    ind_route_note: "320–340 / 322–342",
    official_sources: NL_FORM_9511_SOURCES,
  },
  {
    slug: "cocuk-ebeveyn",
    order: 2,
    label_tr: "Küçük çocuğun ebeveynle birlikte kalması",
    label_en: "Young child staying with parent",
    description_tr: "Reşit olmayan çocuk — sponsor veya eşin yanında kalış (Form 9511 §326).",
    description_en: "Minor child joining sponsor or spouse in the Netherlands.",
    route_type: null,
    form_available: false,
    ind_route_note: "326",
  },
  {
    slug: "cocuk-dogum-hollanda",
    order: 3,
    label_tr: "Hollanda'da doğan çocuk için oturma izni",
    label_en: "Residence permit for child born in the Netherlands",
    description_tr: "Hollanda'da doğum sonrası oturum — ayrı IND süreci.",
    description_en: "Post-birth residence procedure in the Netherlands.",
    route_type: null,
    form_available: false,
  },
  {
    slug: "evlat-edinme",
    order: 4,
    label_tr: "Evlat edinilen çocuk için oturma izni",
    label_en: "Residence permit for adopted child",
    description_tr: "Evlat edinme belgeleri ve sponsor koşulları — Form 9512 veya özel durum.",
    description_en: "Adoption documents and sponsor requirements.",
    route_type: "family_9512",
    form_available: false,
  },
  {
    slug: "koruyucu-aile",
    order: 5,
    label_tr: "Koruyucu aile yanında kalacak çocuk",
    label_en: "Child staying with foster family",
    description_tr: "Koruyucu aile düzenlemesi — özel kanıt ve yetki belgeleri.",
    description_en: "Foster care arrangement with special evidence requirements.",
    route_type: null,
    form_available: false,
  },
  {
    slug: "chavez",
    order: 6,
    label_tr: "Reşit olmayan Hollandalı çocuk ile ikamet (Chavez)",
    label_en: "Residence with minor Dutch child (Chavez)",
    description_tr: "Chavez kararı kapsamında ebeveyn oturumu — ayrı hukuki rota.",
    description_en: "Parent residence under Chavez jurisprudence.",
    route_type: null,
    form_available: false,
  },
  {
    slug: "ab-yasasi",
    order: 7,
    label_tr: "AB vatandaşı aile üyeleri için AB yasası doğrulaması",
    label_en: "Verification of EU law for EU citizen family members",
    description_tr: "Verification EU Law — AB/Türkiye Ortaklık rejimi dahil ayrı başvuru.",
    description_en: "Verification EU Law route; includes EU-Turkey association where applicable.",
    route_type: null,
    form_available: false,
  },
  {
    slug: "iltica-aile",
    order: 8,
    label_tr: "İltica aile birleşimi",
    label_en: "Refugee family reunification",
    description_tr: "Mülteci statüsündeki sponsor — muafiyetler ve farklı süreler.",
    description_en: "Sponsor with refugee status — exemptions and different timelines.",
    route_type: null,
    form_available: false,
  },
  {
    slug: "aesm-madde-8",
    order: 9,
    label_tr: "Avrupa İnsan Hakları Sözleşmesi Madde 8 aile üyeleri oturumu",
    label_en: "ECHR Article 8 family member residence",
    description_tr: "AESH Madde 8 — insani zemin; ayrı değerlendirme ve kanıt.",
    description_en: "Article 8 ECHR humanitarian grounds; separate assessment.",
    route_type: null,
    form_available: false,
  },
];

export function getNetherlandsLongTermCategory(
  slug: string,
): NetherlandsLongTermCategory | undefined {
  return NETHERLANDS_LONG_TERM_CATEGORIES.find((c) => c.slug === slug);
}

export function netherlandsLongTermCategoryPath(slug: string): string {
  return `/basvuru/uzun-donem/hollanda/${slug}`;
}
