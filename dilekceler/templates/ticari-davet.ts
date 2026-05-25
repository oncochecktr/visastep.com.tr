import type { DilekceTemplate } from "../types";

export const ticariDavet: DilekceTemplate = {
  id: "schengen-ticari-davet",
  categoryId: "ticari",
  title: {
    tr: "Ticari ziyaret dilekçesi",
    en: "Business visit letter",
    ru: "Письмо для делового визита",
  },
  description: {
    tr: "İş görüşmesi, fuar veya ticari toplantı için",
    en: "For meetings, trade fairs or commercial visits",
    ru: "Для переговоров, выставок и коммерческих визитов",
  },
  consulateHint: {
    tr: "Davet mektubu ve şirket belgeleri genelde ayrıca istenir; bu metin başvuru sahibi dilekçesidir.",
    en: "Invitation and company documents are usually separate; this is the applicant's letter.",
    ru: "Приглашение и документы компании обычно отдельно; это письмо заявителя.",
  },
  fields: [
    { key: "gonderenAdSoyad", type: "text", label: { tr: "Ad soyad", en: "Full name", ru: "ФИО" }, required: true },
    { key: "sirketUnvan", type: "text", label: { tr: "Şirket / kurum", en: "Company", ru: "Компания" }, required: true },
    { key: "konsolosluk", type: "text", label: { tr: "Konsolosluk", en: "Consulate", ru: "Консульство" }, required: true },
    { key: "hedefUlke", type: "text", label: { tr: "Hedef ülke", en: "Destination", ru: "Страна" }, required: true },
    { key: "davetKurum", type: "text", label: { tr: "Davet eden kurum", en: "Inviting organisation", ru: "Приглашающая организация" }, required: true },
    { key: "toplantiKonusu", type: "textarea", label: { tr: "Görüşme / etkinlik konusu", en: "Meeting / event subject", ru: "Тема встречи" }, rows: 2, required: true },
    { key: "seyahatTarihleri", type: "text", label: { tr: "Seyahat tarihleri", en: "Travel dates", ru: "Даты поездки" }, required: true },
    { key: "tarih", type: "date", label: { tr: "Dilekçe tarihi", en: "Letter date", ru: "Дата" }, required: true },
  ],
  sampleValues: {
    gonderenAdSoyad: "Mehmet Demir",
    sirketUnvan: "ABC Teknoloji A.Ş.",
    konsolosluk: "Fransa Konsolosluğu — Ankara",
    hedefUlke: "Fransa",
    davetKurum: "Partenaire SARL, Paris",
    toplantiKonusu: "Distribütörlük görüşmesi ve sözleşme ön müzakeresi.",
    seyahatTarihleri: "10–14 Temmuz 2026",
    tarih: "2026-05-01",
  },
  body: `{{gonderenAdSoyad}}
{{sirketUnvan}}

{{konsolosluk}}
{{tarih}}

Sayın Yetkili,

{{hedefUlke}}'ye ticari vize başvurum kapsamında dilekçemi sunuyorum.

Davet eden kurum: {{davetKurum}}
Görüşme / etkinlik: {{toplantiKonusu}}
Seyahat tarihleri: {{seyahatTarihleri}}

Ziyaret sonunda Türkiye'deki iş ve görevlerime döneceğimi beyan ederim.

Saygılarımla,
{{gonderenAdSoyad}}`,
};
