import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const SWEDEN_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "SE",
  countryName: "İsveç",
  title: "İsveç — çalışma izni yol haritası",
  subtitle:
    "İsveç’te temel mantık: iş teklifi → online başvuru (Migration Agency) → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:sweden:v1",
  assessmentHref: "/degerlendirme/uzun-donem/isvec/calisma-izni",
  steps: [
    {
      id: "se-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: sponsorlu çalışma (work permit)",
      detail:
        "İsveç’te çoğu kişi için ana mantık sponsorlu work permit. İlk iş: iş teklifin ve sözleşmen var mı netleştir.",
    },
    {
      id: "se-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme",
      detail:
        "Pozisyon, maaş ve görev tanımı net olmalı. Sözleşme çoğu rotanın merkezidir.",
    },
    {
      id: "se-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + (gerekirse) eğitim/deneyim kanıtı. Resmi listeye göre eksiksiz hazırla.",
    },
    {
      id: "se-work-04-online",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Online başvuru (Migration Agency)",
      detail: "Başvuru adımı genelde online yapılır. Doğru kategori seçimi kritik.",
    },
    {
      id: "se-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Online başvurudan sonra randevu/biyometri adımı olur (ülkeye/kanala göre).",
    },
    {
      id: "se-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "İsveç’te",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

