/**
 * Hollanda vize/oturum kısaltmaları — kullanıcı metinlerinde önce kısaltma, sonra Türkçe açıklama.
 * Örnek: "MVV — Geçici oturum ve giriş vizesi"
 */
export const NL_TERMS_TR = {
  ind: {
    abbr: "IND",
    tr: "Hollanda Göç ve Vatandaşlık Dairesi",
  },
  mvv: {
    abbr: "MVV",
    tr: "Geçici oturum ve giriş vizesi",
  },
  mvvResidence: {
    abbr: "MVV + oturum",
    tr: "Geçici giriş vizesi ve oturma izni birlikte",
  },
  bsn: {
    abbr: "BSN",
    tr: "Sosyal güvenlik / vatandaşlık numarası (Burgerservicenummer)",
  },
  vNumber: {
    abbr: "V-numarası",
    tr: "IND başvuru ve dosya numarası",
  },
  inburgering: {
    abbr: "Inburgering",
    tr: "Yeni gelen entegrasyon süreci ve sınavı",
  },
  inburgeringExam: {
    abbr: "Inburgeringsexamen A1",
    tr: "Yurtdışı temel dil ve entegrasyon sınavı (A1 düzeyi)",
  },
  tb: {
    abbr: "TB",
    tr: "Tüberküloz (verem) taraması",
  },
  ggd: {
    abbr: "GGD",
    tr: "Hollanda halk sağlığı kurumu (tarama için)",
  },
  zivver: {
    abbr: "Zivver",
    tr: "Güvenli resmi e-posta gönderim sistemi",
  },
  duo: {
    abbr: "DUO",
    tr: "Sınav sonuçlarını veren resmi kurum",
  },
  nww: {
    abbr: "Netherlands Worldwide",
    tr: "Hollanda büyükelçilik randevu portalı (Türkiye)",
  },
  euEea: {
    abbr: "AB/AEA",
    tr: "Avrupa Birliği / Avrupa Ekonomik Alanı",
  },
  terApel: {
    abbr: "Ter Apel",
    tr: "IND posta merkezi (Hollanda)",
  },
} as const;

export type NlTermKey = keyof typeof NL_TERMS_TR;

/** "MVV — Geçici oturum ve giriş vizesi" */
export function nlTerm(key: NlTermKey): string {
  const t = NL_TERMS_TR[key];
  return `${t.abbr} — ${t.tr}`;
}

/** Parantez içinde kısaltma: "Geçici oturum ve giriş vizesi (MVV)" */
export function nlTermTrFirst(key: NlTermKey): string {
  const t = NL_TERMS_TR[key];
  return `${t.tr} (${t.abbr})`;
}
