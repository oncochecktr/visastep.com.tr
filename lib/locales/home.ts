import homeEnBase from "@/locales/en.json";
import homeRuBase from "@/locales/ru.json";
import homeTrBase from "@/locales/tr.json";
import {
  schengenCategoryOrderEn,
  schengenChecklistEn,
  schengenCountryOrderEn,
} from "./schengen-checklist-en";
import {
  schengenCategoryOrderRu,
  schengenChecklistRu,
  schengenCountryOrderRu,
} from "./schengen-checklist-ru";
import {
  schengenCategoryOrderTr,
  schengenChecklistTr,
  schengenCountryOrderTr,
  type SchengenChecklistData,
} from "./schengen-checklist-tr";
import {
  schengenPurposesEn,
  schengenPurposesRu,
  schengenPurposesTr,
} from "./schengen-purposes";
import { getWhatsappLeadCopy, type WhatsAppLeadCopy } from "./whatsapp-lead";

export type Locale = "tr" | "ru" | "en";

export const locales: Locale[] = ["tr", "ru", "en"];

function mergeHomeChecklist<T extends (typeof homeTrBase)["checklist"]>(
  base: T,
  schengen: SchengenChecklistData,
  schengenCountryOrder: readonly string[],
  schengenCategoryOrder: readonly string[],
  region: { regionLabel: string; regionUs: string; regionSchengen: string; categoryLabel: string; schengenCommonSection: string; schengenCategorySection: string; schengenCountryNoteTitle: string; centerPrefix: string },
) {
  const { schengenSoon: _removed, ...rest } = base as T & { schengenSoon?: string };
  return {
    ...rest,
    ...region,
    schengen,
    schengenCountryOrder: [...schengenCountryOrder],
    schengenCategoryOrder: [...schengenCategoryOrder],
  };
}

function withWhatsappLead<T extends Record<string, unknown>>(base: T, locale: Locale) {
  return {
    ...base,
    whatsappLead: (base as { whatsappLead?: WhatsAppLeadCopy }).whatsappLead ?? getWhatsappLeadCopy(locale),
  };
}

const homeTr = {
  ...withWhatsappLead(homeTrBase, "tr"),
  applicationTypes: {
    ...homeTrBase.applicationTypes,
    schengen: {
      ...homeTrBase.applicationTypes.schengen,
      desc: "Seyahat amacınıza göre ülkeye özel form ve belgeler — turistikten resmi ziyarete kadar.",
      purposes: schengenPurposesTr,
    },
  },
  checklist: mergeHomeChecklist(
    homeTrBase.checklist,
    schengenChecklistTr,
    schengenCountryOrderTr,
    schengenCategoryOrderTr,
    {
      regionLabel: "Bölge",
      regionUs: "ABD (DS-160)",
      regionSchengen: "Schengen",
      categoryLabel: "Seyahat amacı",
      schengenCommonSection: "Ortak hazırlık (çoğu Schengen başvurusu)",
      schengenCategorySection: "Seyahat amacına göre sık hazırlananlar",
      schengenCountryNoteTitle: "Ülkeye özel not",
      centerPrefix: "Başvuru merkezi",
    },
  ),
};

const homeEn = {
  ...withWhatsappLead(homeEnBase, "en"),
  applicationTypes: {
    ...homeEnBase.applicationTypes,
    schengen: {
      ...homeEnBase.applicationTypes.schengen,
      desc: "Country-specific forms and documents based on your travel purpose.",
      purposes: schengenPurposesEn,
    },
  },
  checklist: mergeHomeChecklist(
    homeEnBase.checklist,
    schengenChecklistEn as SchengenChecklistData,
    schengenCountryOrderEn,
    schengenCategoryOrderEn,
    {
      regionLabel: "Region",
      regionUs: "US (DS-160)",
      regionSchengen: "Schengen",
      categoryLabel: "Travel purpose",
      schengenCommonSection: "Common preparation (most Schengen applications)",
      schengenCategorySection: "Often prepared for this purpose",
      schengenCountryNoteTitle: "Country note",
      centerPrefix: "Application center",
    },
  ),
};

const homeRu = {
  ...withWhatsappLead(homeRuBase, "ru"),
  applicationTypes: {
    ...homeRuBase.applicationTypes,
    schengen: {
      ...homeRuBase.applicationTypes.schengen,
      desc: "Анкета и документы зависят от цели поездки.",
      purposes: schengenPurposesRu,
    },
  },
  checklist: mergeHomeChecklist(
    homeRuBase.checklist,
    schengenChecklistRu,
    schengenCountryOrderRu,
    schengenCategoryOrderRu,
    {
      regionLabel: "Регион",
      regionUs: "США (DS-160)",
      regionSchengen: "Шенген",
      categoryLabel: "Цель поездки",
      schengenCommonSection: "Общая подготовка (большинство заявлений)",
      schengenCategorySection: "Часто для этой цели",
      schengenCountryNoteTitle: "Заметка по стране",
      centerPrefix: "Визовый центр",
    },
  ),
};

export type HomeCopy = typeof homeTr;

export const homeCopy: Record<Locale, HomeCopy> = {
  tr: homeTr,
  ru: homeRu,
  en: homeEn,
};
