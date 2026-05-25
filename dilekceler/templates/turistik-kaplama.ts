import type { DilekceTemplate } from "../types";

export const turistikKaplama: DilekceTemplate = {
  id: "schengen-turistik-kaplama",
  categoryId: "turistik",
  title: {
    tr: "Turistik vize kapak mektubu",
    en: "Tourist visa cover letter",
    ru: "Сопроводительное письмо (туризм)",
  },
  description: {
    tr: "Schengen turistik başvurusu için kısa kapak / dilekçe metni",
    en: "Short cover letter for Schengen tourist applications",
    ru: "Краткое письмо для туристической шенгенской визы",
  },
  consulateHint: {
    tr: "Metni kendi durumunuza göre düzenleyin; konsolosluk ek belge isteyebilir.",
    en: "Adapt the text to your case; the consulate may request further documents.",
    ru: "Адаптируйте текст под вашу ситуацию; консульство может запросить дополнительные документы.",
  },
  fields: [
    { key: "gonderenAdSoyad", type: "text", label: { tr: "Ad soyad", en: "Full name", ru: "ФИО" }, required: true },
    { key: "gonderenAdres", type: "textarea", label: { tr: "Adres", en: "Address", ru: "Адрес" }, rows: 2, required: true },
    { key: "konsolosluk", type: "text", label: { tr: "Konsolosluk / başvuru merkezi", en: "Consulate / VAC", ru: "Консульство / VAC" }, required: true },
    { key: "hedefUlke", type: "text", label: { tr: "Hedef ülke", en: "Destination country", ru: "Страна назначения" }, required: true },
    { key: "seyahatBaslangic", type: "date", label: { tr: "Seyahat başlangıcı", en: "Travel start", ru: "Начало поездки" }, required: true },
    { key: "seyahatBitis", type: "date", label: { tr: "Seyahat bitişi", en: "Travel end", ru: "Конец поездки" }, required: true },
    { key: "gidisAmaci", type: "textarea", label: { tr: "Seyahat amacı (kısa)", en: "Purpose of trip (brief)", ru: "Цель поездки" }, rows: 2, required: true },
    { key: "masrafKaynagi", type: "text", label: { tr: "Masraf karşılayan", en: "Who pays expenses", ru: "Кто оплачивает расходы" }, required: true },
    { key: "donusPlani", type: "textarea", label: { tr: "Türkiye'ye dönüş planı", en: "Return plan to home country", ru: "План возвращения" }, rows: 2, required: true },
    { key: "tarih", type: "date", label: { tr: "Dilekçe tarihi", en: "Letter date", ru: "Дата письма" }, required: true },
  ],
  sampleValues: {
    gonderenAdSoyad: "Ayşe Yılmaz",
    gonderenAdres: "Kadıköy, İstanbul — Türkiye",
    konsolosluk: "Almanya Konsolosluğu — İstanbul",
    hedefUlke: "Almanya",
    seyahatBaslangic: "2026-06-15",
    seyahatBitis: "2026-06-28",
    gidisAmaci: "Turistik gezi; Berlin ve çevresini ziyaret etmek istiyorum.",
    masrafKaynagi: "Masraflarımı kendim karşılayacağım.",
    donusPlani: "Seyahat sonunda iş ve aile bağlarım nedeniyle Türkiye'ye döneceğim.",
    tarih: "2026-05-01",
  },
  body: `{{gonderenAdSoyad}}
{{gonderenAdres}}

{{konsolosluk}}
{{tarih}}

Sayın Yetkili,

{{hedefUlke}} için Schengen turistik vize başvurum kapsamında dilekçemi sunuyorum.

Seyahat tarihlerim: {{seyahatBaslangic}} – {{seyahatBitis}}
Seyahat amacım: {{gidisAmaci}}

Masraflar: {{masrafKaynagi}}

Türkiye'ye dönüş planım: {{donusPlani}}

Başvuruma eklediğim belgelerin (rezervasyon, sigorta, mali durum vb.) dilekçemle tutarlı olduğunu beyan ederim.

Gereğini arz ederim.

Saygılarımla,
{{gonderenAdSoyad}}`,
};
