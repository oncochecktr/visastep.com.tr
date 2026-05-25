import type { DilekceTemplate } from "../types";

export const aileZiyareti: DilekceTemplate = {
  id: "schengen-aile-ziyareti",
  categoryId: "aile-ziyareti",
  title: {
    tr: "Aile ziyareti dilekçesi",
    en: "Family visit letter",
    ru: "Письмо для семейного визита",
  },
  description: {
    tr: "Akraba / aile ziyareti amaçlı Schengen başvurusu",
    en: "For visiting family members in Schengen area",
    ru: "Для визита к родственникам в шенгенской зоне",
  },
  consulateHint: {
    tr: "Akrabalık belgesi ve ev sahibi davet yazısı genelde ayrıca sunulur.",
    en: "Proof of relationship and host invitation are usually submitted separately.",
    ru: "Документы о родстве и приглашение принимающей стороны обычно отдельно.",
  },
  fields: [
    { key: "gonderenAdSoyad", type: "text", label: { tr: "Ad soyad", en: "Full name", ru: "ФИО" }, required: true },
    { key: "konsolosluk", type: "text", label: { tr: "Konsolosluk", en: "Consulate", ru: "Консульство" }, required: true },
    { key: "hedefUlke", type: "text", label: { tr: "Ziyaret edilecek ülke", en: "Country to visit", ru: "Страна визита" }, required: true },
    { key: "akrabaAd", type: "text", label: { tr: "Ziyaret edilecek kişi", en: "Person to visit", ru: "Кого посещаете" }, required: true },
    { key: "akrabalik", type: "text", label: { tr: "Akrabalık derecesi", en: "Relationship", ru: "Степень родства" }, required: true },
    { key: "konaklama", type: "text", label: { tr: "Konaklama", en: "Accommodation", ru: "Проживание" }, required: true },
    { key: "seyahatTarihleri", type: "text", label: { tr: "Seyahat tarihleri", en: "Travel dates", ru: "Даты" }, required: true },
    { key: "donusPlani", type: "textarea", label: { tr: "Dönüş planı", en: "Return plan", ru: "План возвращения" }, rows: 2, required: true },
    { key: "tarih", type: "date", label: { tr: "Dilekçe tarihi", en: "Letter date", ru: "Дата" }, required: true },
  ],
  sampleValues: {
    gonderenAdSoyad: "Zeynep Kaya",
    konsolosluk: "Hollanda Konsolosluğu — İstanbul",
    hedefUlke: "Hollanda",
    akrabaAd: "Elif Kaya",
    akrabalik: "Kız kardeş",
    konaklama: "Ailemin evinde kalacağım.",
    seyahatTarihleri: "1–20 Ağustos 2026",
    donusPlani: "Eşim ve işim Türkiye'de; süre sonunda döneceğim.",
    tarih: "2026-05-01",
  },
  body: `{{gonderenAdSoyad}}

{{konsolosluk}}
{{tarih}}

Sayın Yetkili,

{{hedefUlke}}'de aile ziyareti amaçlı vize başvurum için dilekçemi sunuyorum.

Ziyaret edeceğim kişi: {{akrabaAd}} ({{akrabalik}})
Konaklama: {{konaklama}}
Seyahat tarihleri: {{seyahatTarihleri}}

Dönüş planım: {{donusPlani}}

Saygılarımla,
{{gonderenAdSoyad}}`,
};
