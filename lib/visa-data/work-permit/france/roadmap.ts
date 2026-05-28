import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const FRANCE_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "FR",
  countryName: "Fransa",
  title: "Fransa — çalışma izni yol haritası",
  subtitle: "Basit mantık: iş teklifi → France-Visas → konsolosluk → giriş → yerel kayıt/oturum.",
  storageKey: "work-permit:france:v1",
  assessmentHref: "/degerlendirme/uzun-donem/fransa/calisma-izni",
  steps: [
    {
      id: "fr-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç (Talent mı, salarié mi?)",
      detail: "Talent ve klasik employee rotaları farklıdır. İlk iş doğru kategori.",
    },
    {
      id: "fr-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme",
      detail: "İş sözleşmesi ve işveren süreçleri başvurunun temelidir.",
    },
    {
      id: "fr-work-03-apply",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "France-Visas başvurusu",
      detail: "France-Visas üzerinden akış takip edilir; doğru kategori seçimi kritik.",
    },
    {
      id: "fr-work-04-interview",
      order: 4,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Konsolosluk randevusu / biyometri",
      detail: "Randevu ile başvuru tamamlanır (operatöre göre değişebilir).",
    },
    {
      id: "fr-work-05-arrival",
      order: 5,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Fransa’da",
      headline: "Giriş + yerel kayıt/oturum adımları",
      detail: "Girişten sonra oturum adımları ve yerel süreçler olur (rotaya göre).",
    },
  ],
};

