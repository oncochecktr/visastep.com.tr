import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const DENMARK_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "DK",
  countryName: "Danimarka",
  title: "Danimarka — çalışma izni yol haritası",
  subtitle:
    "Danimarka’da temel mantık: doğru kategori seç → online başvuru (SIRI/New to Denmark) → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:denmark:v1",
  assessmentHref: "/degerlendirme/uzun-donem/danimarka/calisma-izni",
  steps: [
    {
      id: "dk-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Önce rota/kategori seç",
      detail:
        "Danimarka’da kategori seçimi çok önemli. Mesleğin Positive List’te mi? Sponsorlu mu ilerliyorsun? İlk adım bunu netleştirmek.",
    },
    {
      id: "dk-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme",
      detail:
        "Çoğu rota iş teklifi ve sözleşme ile güçlenir. Pozisyon, maaş ve görev tanımı net ve tutarlı olmalı.",
    },
    {
      id: "dk-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + (gerekirse) diploma/deneyim belgeleri. Resmi portal listesine göre eksiksiz hazırla.",
    },
    {
      id: "dk-work-04-online",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Online başvuru (SIRI / New to Denmark)",
      detail:
        "Başvuru adımı genelde online yapılır. Doğru kategori seçip belgeleri yüklemek kritik.",
    },
    {
      id: "dk-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Online başvurudan sonra randevu/biyometri adımı olur (ülkeye/kanala göre).",
    },
    {
      id: "dk-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Danimarka’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

