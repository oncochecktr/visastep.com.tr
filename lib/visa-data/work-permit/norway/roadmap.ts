import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const NORWAY_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "NO",
  countryName: "Norveç",
  title: "Norveç — çalışma izni yol haritası",
  subtitle: "Norveç AB değil. En temel mantık: nitelikli iş + UDI online başvuru + randevu/biyometri.",
  storageKey: "work-permit:norway:v1",
  assessmentHref: "/degerlendirme/uzun-donem/norvec/calisma-izni",
  steps: [
    {
      id: "no-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: Skilled Worker mı?",
      detail:
        "Çoğu kişi için ana rota Skilled Worker. İlk iş: mesleğin ve sözleşmen UDI şartlarına uyuyor mu bak.",
    },
    {
      id: "no-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme",
      detail:
        "Norveç’te iş teklifi ve sözleşme çoğu rotanın merkezinde. Pozisyon, maaş ve görev tanımı net olmalı.",
    },
    {
      id: "no-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + eğitim/deneyim kanıtı + sözleşme. UDI listesine göre eksiksiz hazırlayın.",
    },
    {
      id: "no-work-04-udi",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Online başvuru (UDI)",
      detail: "Başvuru adımı genelde UDI üzerinden online yapılır. Doğru kategori seçimi kritik.",
    },
    {
      id: "no-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Online başvurudan sonra randevu/biyometri adımı olur (ülkeye/kanala göre).",
    },
    {
      id: "no-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Norveç’te",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. UDI yönlendirmelerine göre ilerleyin.",
    },
  ],
};

