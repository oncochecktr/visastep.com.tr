import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const SWITZERLAND_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "CH",
  countryName: "İsviçre",
  title: "İsviçre — çalışma izni yol haritası",
  subtitle:
    "Basit mantık: iş teklifi → işveren/kanton süreci → (gerekirse) vize → giriş → kayıt/ikamet.",
  storageKey: "work-permit:switzerland:v1",
  assessmentHref: "/degerlendirme/uzun-donem/isvicre/calisma-izni",
  steps: [
    {
      id: "ch-work-01-offer",
      order: 1,
      icon: "check",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "İş teklifi / sözleşme",
      detail: "İsviçre’de en temel parça: İsviçre işvereni ve net rol/sözleşme.",
    },
    {
      id: "ch-work-02-canton",
      order: 2,
      icon: "folder",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "Kanton başvurusu / onayı (işveren yürütür)",
      detail: "Çoğu senaryoda işveren kanton sürecini yürütür. Kotalar/kurallar önemlidir.",
    },
    {
      id: "ch-work-03-visa",
      order: 3,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Vize / giriş adımı (uygunsa)",
      detail: "Duruma göre giriş vizesi ve başvuru adımı olur. Resmi yönlendirmeyi takip et.",
    },
    {
      id: "ch-work-04-arrival",
      order: 4,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "İsviçre’de",
      headline: "Giriş + kayıt + ikamet",
      detail: "Girişten sonra yerel kayıt ve izin kartı adımları olur (kanton).",
    },
  ],
};

