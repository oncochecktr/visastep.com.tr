/** Resmi İsviçre aile birleşimi kaynakları */

export type SwitzerlandOfficialSource = {
  label_tr: string;
  href: string;
};

export const CH_FAMILY_REUNIFICATION_SOURCES: SwitzerlandOfficialSource[] = [
  {
    label_tr: "SEM — aile birleşimi (Familiennachzug)",
    href: "https://www.sem.admin.ch/sem/en/home/themen/familiennachzug.html",
  },
  {
    label_tr: "SEM — dil şartları SSS",
    href: "https://www.sem.admin.ch/sem/en/home/themen/aufenthalt/faq.html",
  },
  {
    label_tr: "EDA — İsviçre Büyükelçiliği Ankara",
    href: "https://www.eda.admin.ch/ankara",
  },
  {
    label_tr: "VFS Global — İsviçre vize (Türkiye)",
    href: "https://visa.vfsglobal.com/tur/en/che",
  },
  {
    label_tr: "SEM — dil yeterliliği merkblatt",
    href: "https://www.sem.admin.ch/sem/en/home/themen/aufenthalt/nicht-eu_efta-angehoerige/sprachkompetenzen.html",
  },
];

export const CH_VFS_TR_URL = "https://visa.vfsglobal.com/tur/en/che";
