import type { Locale } from "./home";

export type SchengenPurposeOption = {
  value: string;
  label: string;
  description: string;
};

/** URL `?amac=` ve checklist kategori anahtarları ile aynı. */
export const SCHENGEN_PURPOSE_VALUES = [
  "turistik",
  "ticari",
  "aile",
  "ogrenci",
  "kulturel",
  "spor",
  "konferans",
  "transit",
  "saglik",
  "resmi",
  "diger",
] as const;

export type SchengenPurposeValue = (typeof SCHENGEN_PURPOSE_VALUES)[number];

export const schengenPurposesTr: SchengenPurposeOption[] = [
  { value: "turistik", label: "Turistik", description: "Gezi / kısa seyahat" },
  { value: "ticari", label: "İş", description: "İş toplantısı / fuar / şirket" },
  { value: "aile", label: "Aile veya arkadaş ziyareti", description: "Akraba / arkadaş ziyareti" },
  { value: "ogrenci", label: "Eğitim", description: "Eğitim / kısa kurs" },
  { value: "kulturel", label: "Kültürel", description: "Festival / etkinlik / sanat" },
  { value: "spor", label: "Sportif", description: "Turnuva / spor etkinliği" },
  { value: "konferans", label: "Konferans / fuar", description: "Etkinlik / business event" },
  { value: "transit", label: "Havalimanı transit", description: "Aktarma / kısa geçiş" },
  { value: "saglik", label: "Sağlık sebepleri", description: "Medikal amaç" },
  { value: "resmi", label: "Resmi ziyaret", description: "Kurumsal / devlet" },
  { value: "diger", label: "Diğer", description: "Özel durum" },
];

export const schengenPurposesEn: SchengenPurposeOption[] = [
  { value: "turistik", label: "Tourism", description: "Leisure / short stay" },
  { value: "ticari", label: "Business", description: "Meetings / trade fair / company" },
  { value: "aile", label: "Family visit", description: "Relatives or friends" },
  { value: "ogrenci", label: "Student", description: "Study / short course" },
  { value: "kulturel", label: "Cultural", description: "Festival / event / arts" },
  { value: "spor", label: "Sports", description: "Tournament / sports event" },
  { value: "konferans", label: "Conference / fair", description: "Event / business gathering" },
  { value: "transit", label: "Transit", description: "Connection / short passage" },
  { value: "saglik", label: "Medical", description: "Treatment purpose" },
  { value: "resmi", label: "Official", description: "Corporate / government" },
  { value: "diger", label: "Other", description: "Special case" },
];

export const schengenPurposesRu: SchengenPurposeOption[] = [
  { value: "turistik", label: "Туризм", description: "Поездка / короткий визит" },
  { value: "ticari", label: "Бизнес", description: "Встречи / выставка / компания" },
  { value: "aile", label: "Визит к родным", description: "Родственники / друзья" },
  { value: "ogrenci", label: "Студент", description: "Учёба / короткий курс" },
  { value: "kulturel", label: "Культура", description: "Фестиваль / мероприятие" },
  { value: "spor", label: "Спорт", description: "Турнир / спортивное событие" },
  { value: "konferans", label: "Конференция / выставка", description: "Мероприятие / бизнес" },
  { value: "transit", label: "Транзит", description: "Пересадка / короткий проезд" },
  { value: "saglik", label: "Лечение", description: "Медицинская цель" },
  { value: "resmi", label: "Официальный визит", description: "Организация / государство" },
  { value: "diger", label: "Другое", description: "Особый случай" },
];

const BY_LOCALE: Record<Locale, SchengenPurposeOption[]> = {
  tr: schengenPurposesTr,
  en: schengenPurposesEn,
  ru: schengenPurposesRu,
};

export function getSchengenPurposeOption(
  value: string | null,
  locale: Locale,
): SchengenPurposeOption | undefined {
  if (!value) return undefined;
  return BY_LOCALE[locale].find((p) => p.value === value);
}

export function getSchengenPurposeLabel(value: string | null, locale: Locale): string {
  return getSchengenPurposeOption(value, locale)?.label ?? value ?? "";
}

/** Eski İngilizce checklist anahtarları ve kısa `amac` değerleri → yeni anahtar */
const LEGACY_PURPOSE: Record<string, SchengenPurposeValue> = {
  turistik: "turistik",
  ticari: "ticari",
  aile: "aile",
  ogrenci: "ogrenci",
  tourist: "turistik",
  business: "ticari",
  family: "aile",
  student: "ogrenci",
  cultural: "kulturel",
  sports: "spor",
  conference: "konferans",
  medical: "saglik",
  official: "resmi",
  other: "diger",
};

export function normalizeSchengenPurpose(value: string | null): string | null {
  if (!value) return null;
  if ((SCHENGEN_PURPOSE_VALUES as readonly string[]).includes(value)) return value;
  return LEGACY_PURPOSE[value] ?? null;
}
