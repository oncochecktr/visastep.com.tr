import type { DilekceTemplate } from "../types";

export const kulturelEtkinlik: DilekceTemplate = {
  id: "schengen-kulturel-etkinlik",
  categoryId: "kulturel",
  title: {
    tr: "Kültürel etkinlik dilekçesi",
    en: "Cultural event letter",
    ru: "Письмо для культурного мероприятия",
  },
  description: {
    tr: "Festival, konser, sergi veya kültürel program ziyareti",
    en: "Festivals, concerts, exhibitions or cultural programs",
    ru: "Фестивали, концерты, выставки",
  },
  consulateHint: {
    tr: "Bilet, program davetiyesi veya organizasyon yazısı eklenmelidir.",
    en: "Tickets, invitation or organiser letter should be attached.",
    ru: "Приложите билеты, приглашение или письмо организатора.",
  },
  fields: [
    { key: "gonderenAdSoyad", type: "text", label: { tr: "Ad soyad", en: "Full name", ru: "ФИО" }, required: true },
    { key: "konsolosluk", type: "text", label: { tr: "Konsolosluk", en: "Consulate", ru: "Консульство" }, required: true },
    { key: "hedefUlke", type: "text", label: { tr: "Hedef ülke", en: "Destination", ru: "Страна" }, required: true },
    { key: "etkinlikAdi", type: "text", label: { tr: "Etkinlik adı", en: "Event name", ru: "Название мероприятия" }, required: true },
    { key: "etkinlikDetay", type: "textarea", label: { tr: "Etkinlik açıklaması", en: "Event details", ru: "Описание" }, rows: 3, required: true },
    { key: "seyahatTarihleri", type: "text", label: { tr: "Seyahat tarihleri", en: "Travel dates", ru: "Даты" }, required: true },
    { key: "tarih", type: "date", label: { tr: "Dilekçe tarihi", en: "Letter date", ru: "Дата" }, required: true },
  ],
  sampleValues: {
    gonderenAdSoyad: "Can Öztürk",
    konsolosluk: "İtalya Konsolosluğu — İzmir",
    hedefUlke: "İtalya",
    etkinlikAdi: "Venedik Bienali ziyareti",
    etkinlikDetay: "Resmi program kapsamında 5 günlük kültürel ziyaret; konaklama ve ulaşım biletlerim ekte.",
    seyahatTarihleri: "12–17 Eylül 2026",
    tarih: "2026-05-01",
  },
  body: `{{gonderenAdSoyad}}

{{konsolosluk}}
{{tarih}}

Sayın Yetkili,

{{hedefUlke}}'ye kültürel amaçlı vize başvurum için dilekçemi sunuyorum.

Etkinlik: {{etkinlikAdi}}
Detay: {{etkinlikDetay}}
Seyahat tarihleri: {{seyahatTarihleri}}

Etkinlik sonunda Türkiye'ye döneceğimi beyan ederim.

Saygılarımla,
{{gonderenAdSoyad}}`,
};
