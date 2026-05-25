import type { DilekceTemplate } from "../types";

export const ogrenciMotivasyon: DilekceTemplate = {
  id: "schengen-ogrenci-motivasyon",
  categoryId: "ogrenci",
  title: {
    tr: "Öğrenci / eğitim motivasyon mektubu",
    en: "Student motivation letter",
    ru: "Мотивационное письмо (учёба)",
  },
  description: {
    tr: "Kısa süreli eğitim, staj veya değişim programı başvuruları",
    en: "Short courses, internships or exchange programs",
    ru: "Краткие курсы, стажировки, обмен",
  },
  consulateHint: {
    tr: "Kabul mektubu ve eğitim planı ayrı belge olarak sunulmalıdır.",
    en: "Admission letter and study plan should be attached separately.",
    ru: "Письмо о зачислении и план обучения — отдельно.",
  },
  fields: [
    { key: "gonderenAdSoyad", type: "text", label: { tr: "Ad soyad", en: "Full name", ru: "ФИО" }, required: true },
    { key: "konsolosluk", type: "text", label: { tr: "Konsolosluk", en: "Consulate", ru: "Консульство" }, required: true },
    { key: "hedefUlke", type: "text", label: { tr: "Eğitim ülkesi", en: "Country of study", ru: "Страна обучения" }, required: true },
    { key: "programAdi", type: "text", label: { tr: "Program / kurum", en: "Program / institution", ru: "Программа / учреждение" }, required: true },
    { key: "motivasyon", type: "textarea", label: { tr: "Motivasyon ve hedefler", en: "Motivation and goals", ru: "Мотивация и цели" }, rows: 4, required: true },
    { key: "donusPlani", type: "textarea", label: { tr: "Program sonrası plan", en: "Plans after program", ru: "Планы после программы" }, rows: 2, required: true },
    { key: "tarih", type: "date", label: { tr: "Dilekçe tarihi", en: "Letter date", ru: "Дата" }, required: true },
  ],
  sampleValues: {
    gonderenAdSoyad: "Selin Arslan",
    konsolosluk: "İspanya Konsolosluğu — Ankara",
    hedefUlke: "İspanya",
    programAdi: "Universidad de Barcelona — yaz okulu",
    motivasyon:
      "İspanyolca dil gelişimim ve uluslararası iletişim bölümü hedeflerim doğrultusunda 4 haftalık programa katılmak istiyorum.",
    donusPlani: "Program bitiminde Türkiye'deki üniversite eğitimime devam edeceğim.",
    tarih: "2026-05-01",
  },
  body: `{{gonderenAdSoyad}}

{{konsolosluk}}
{{tarih}}

Sayın Yetkili,

{{hedefUlke}}'de eğitim amaçlı vize başvurum için motivasyon dilekçemi sunuyorum.

Program: {{programAdi}}

Motivasyonum: {{motivasyon}}

Program sonrası planım: {{donusPlani}}

Saygılarımla,
{{gonderenAdSoyad}}`,
};
