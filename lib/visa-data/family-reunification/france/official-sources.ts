/** Resmi Fransa aile birleşimi kaynakları */

export type FranceOfficialSource = {
  label_tr: string;
  href: string;
};

export const FR_FAMILY_REUNIFICATION_SOURCES: FranceOfficialSource[] = [
  {
    label_tr: "Cerfa 11436*05 — çevrimiçi form (Service Public)",
    href: "https://www.service-public.gouv.fr/particuliers/vosdroits/R1251",
  },
  {
    label_tr: "OFII — aile birleşimi rehberi",
    href: "https://www.ofii.fr/",
  },
  {
    label_tr: "France-Visas — aile / uzun süreli vize",
    href: "https://france-visas.gouv.fr/web/france-visas/motif-familial",
  },
  {
    label_tr: "Service Public — regroupement familial",
    href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11166",
  },
  {
    label_tr: "VLS-TS — giriş sonrası online doğrulama",
    href: "https://administration-etrangers-en-france.interieur.gouv.fr/particuliers/#/sous-thematique/validation",
  },
  {
    label_tr: "Fransa Büyükelçiliği Türkiye",
    href: "https://tr.ambafrance.org/",
  },
];

export const FR_CERFA_ONLINE_URL =
  "https://www.service-public.gouv.fr/particuliers/vosdroits/R1251";
export const FR_FRANCE_VISAS_FAMILY_URL =
  "https://france-visas.gouv.fr/web/france-visas/motif-familial";
