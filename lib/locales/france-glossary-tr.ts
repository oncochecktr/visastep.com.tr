/** Fransa aile birleşimi kısaltmaları — önce kısaltma, sonra Türkçe açıklama */

export const FR_TERMS_TR = {
  ofii: {
    abbr: "OFII",
    tr: "Fransa Göç ve Entegrasyon Ofisi",
  },
  regroupement: {
    abbr: "Regroupement familial",
    tr: "Aile birleşimi (Fransa'daki eş/sponsor başvurusu)",
  },
  viePrivee: {
    abbr: "Vie privée et familiale",
    tr: "Özel ve aile hayatı oturumu (Fransız vatandaşı eş yolu)",
  },
  vlsTs: {
    abbr: "VLS-TS",
    tr: "Uzun süreli vize — bir yıl oturma iznine eşdeğer",
  },
  cerfa: {
    abbr: "Cerfa 11436*05",
    tr: "Resmi aile birleşimi formu (çevrimiçi doldurulur)",
  },
  prefecture: {
    abbr: "Préfecture",
    tr: "İl valiliği (nihai onay)",
  },
  franceVisas: {
    abbr: "France-Visas",
    tr: "Resmi Fransa vize başvuru portalı",
  },
  smic: {
    abbr: "SMIC",
    tr: "Fransa asgari ücret düzeyi (gelir eşiği referansı)",
  },
} as const;

export type FrTermKey = keyof typeof FR_TERMS_TR;

export function frTerm(key: FrTermKey): string {
  const t = FR_TERMS_TR[key];
  return `${t.abbr} — ${t.tr}`;
}
