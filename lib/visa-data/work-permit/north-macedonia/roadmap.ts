import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const NORTH_MACEDONIA_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "MK",
  countryName: "Kuzey Makedonya",
  title: "Kuzey Makedonya — çalışma izni yol haritası",
  subtitle:
    "Basit mantık: iş teklifi → resmi başvuru → randevu/biyometri (varsa) → sonuç → giriş/oturum adımları.",
  storageKey: "work-permit:north-macedonia:v1",
  assessmentHref: "/degerlendirme/uzun-donem/kuzey-makedonya/calisma-izni",
  steps: [
    {
      id: "mk-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Kategori/rota seç",
      detail: "Önce hangi çalışma izni kategorisine girdiğini belirle. (Bu sayfa basit özet.)",
    },
    {
      id: "mk-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme",
      detail: "Sponsorlu rotada iş teklifi temel şarttır. Pozisyon ve maaş tutarlı olmalı.",
    },
    {
      id: "mk-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail: "Pasaport + adli sicil + sözleşme + (işe göre) diploma/deneyim.",
    },
    {
      id: "mk-work-04-apply",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Resmi başvuru",
      detail: "Başvuru adımı kategoriye göre ilgili kurum üzerinden yürür. Resmi yönlendirmeyi takip et.",
    },
    {
      id: "mk-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu / biyometri (varsa)",
      detail: "Bazı kategorilerde randevu-biyometri adımı olur. Verilen talimata göre ilerle.",
    },
    {
      id: "mk-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Kuzey Makedonya’da",
      headline: "Giriş + oturum adımları",
      detail: "Girişten sonra yerel kayıt ve oturum kartı adımları olabilir. Resmi kurala göre hareket et.",
    },
  ],
};

