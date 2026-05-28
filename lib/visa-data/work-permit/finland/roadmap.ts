import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const FINLAND_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "FI",
  countryName: "Finlandiya",
  title: "Finlandiya — çalışma izni yol haritası",
  subtitle:
    "Finlandiya’da temel mantık: iş teklifi → online başvuru (Enter Finland) → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:finland:v1",
  assessmentHref: "/degerlendirme/uzun-donem/finlandiya/calisma-izni",
  steps: [
    {
      id: "fi-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: sponsorlu çalışma",
      detail:
        "Finlandiya’da çoğu rota iş teklifine dayanır. İlk iş: iş teklifin ve sözleşmen var mı netleştir.",
    },
    {
      id: "fi-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme",
      detail:
        "Pozisyon, maaş ve görev tanımı net olmalı. Sözleşme çoğu rotanın merkezidir.",
    },
    {
      id: "fi-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + (gerekirse) eğitim/deneyim kanıtı. Migri listesine göre eksiksiz hazırla.",
    },
    {
      id: "fi-work-04-online",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Online başvuru (Enter Finland)",
      detail: "Başvuru adımı genelde online yapılır. Doğru kategori seçimi kritik.",
    },
    {
      id: "fi-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Online başvurudan sonra randevu/biyometri adımı olur (ülkeye/kanala göre).",
    },
    {
      id: "fi-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Finlandiya’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

