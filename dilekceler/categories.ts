import type { DilekceCategory } from "./types";

export const dilekceCategories: DilekceCategory[] = [
  {
    id: "turistik",
    slug: "turistik",
    icon: "✈",
    title: {
      tr: "Turistik",
      en: "Tourism",
      ru: "Туризм",
    },
    description: {
      tr: "Tatil ve kısa süreli ziyaret kapak mektupları",
      en: "Holiday and short-stay cover letters",
      ru: "Сопроводительные письма для туристических виз",
    },
  },
  {
    id: "ticari",
    slug: "ticari",
    icon: "💼",
    title: {
      tr: "Ticari",
      en: "Business",
      ru: "Деловая",
    },
    description: {
      tr: "İş daveti, fuar ve ticari ziyaret dilekçeleri",
      en: "Business invitations and trade visit letters",
      ru: "Деловые приглашения и коммерческие визиты",
    },
  },
  {
    id: "aile-ziyareti",
    slug: "aile-ziyareti",
    icon: "👨‍👩‍👧",
    title: {
      tr: "Aile ziyareti",
      en: "Family visit",
      ru: "Семейный визит",
    },
    description: {
      tr: "Akraba ve aile ziyareti amaçlı başvurular",
      en: "Letters for visiting relatives",
      ru: "Визиты к родственникам",
    },
  },
  {
    id: "kulturel",
    slug: "kulturel",
    icon: "🎭",
    title: {
      tr: "Kültürel",
      en: "Cultural",
      ru: "Культурная",
    },
    description: {
      tr: "Etkinlik, festival ve kültürel program ziyaretleri",
      en: "Events, festivals and cultural programs",
      ru: "Культурные мероприятия и фестивали",
    },
  },
  {
    id: "ogrenci",
    slug: "ogrenci",
    icon: "🎓",
    title: {
      tr: "Öğrenci",
      en: "Student",
      ru: "Учёба",
    },
    description: {
      tr: "Eğitim ve değişim programı motivasyon mektupları",
      en: "Study and exchange motivation letters",
      ru: "Мотивационные письма для учёбы",
    },
  },
];

export function getCategoryBySlug(slug: string): DilekceCategory | undefined {
  return dilekceCategories.find((c) => c.slug === slug);
}
