/** Kısa marka (logo, OG site_name, şablon son eki). */
export const siteBrand = "VisaStep";

/** Arama ve paylaşım için varsayılan başlık (tarayıcı sekmesi, OG). */
export const siteTitle = "VisaStep — online vize başvuru platformu";

export const siteDescription =
  "VisaStep: çevrimiçi vize başvurunuzda rehberlik — formlar, belgeler, randevu ve görüşme hazırlığı. Ülke ve vize türüne göre uçtan uca destek.";

/** İletişim e-postası (mailto, görünen metin). */
export const contactEmail = "info@visastep.com.tr";

/** Canlı site kökü (www). Üretimde `NEXT_PUBLIC_SITE_URL` bu adrese ayarlanmalıdır. */
export const sitePublicUrl = "https://www.visastep.com.tr";
export const contactWhatsappE164 = "905521015712";

/** İnsan okunaklı telefon (iletişim satırında). */
export const contactPhoneDisplay = "+90 552 101 57 12";

/** `app/opengraph-image.tsx` — LinkedIn, X, Facebook, WhatsApp önizlemesi. */
export const siteOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteTitle,
} as const;

export const siteKeywords = [
  "VisaStep",
  "online vize başvurusu",
  "vize başvurusu",
  "vize danışmanlığı",
  "vize rehberliği",
  "vize randevu",
  "DS-160",
  "ds-160 nasıl doldurulur",
  "ds 160 formu doldurma",
  "abd vize randevu",
  "amerika vizesi ds-160",
  "ceac ds-160",
  "ustraveldocs randevu",
  "usvisa-info randevu",
  "Schengen vizesi",
  "aile birleşimi",
  "Almanya aile birleşimi",
  "Hollanda MVV",
  "uzun dönem vize",
  "vize uygunluk testi",
  "vize blog",
  "vize rehberi",
] as const;
