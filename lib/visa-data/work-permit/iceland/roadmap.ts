import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const ICELAND_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "IS",
  countryName: "İzlanda",
  title: "İzlanda — çalışma izni yol haritası",
  subtitle:
    "İzlanda AB değil. Temel mantık: iş teklifi → başvuru → randevu/biyometri (varsa) → sonuç → giriş/oturum.",
  storageKey: "work-permit:iceland:v1",
  assessmentHref: "/degerlendirme/uzun-donem/izlanda/calisma-izni",
  steps: [
    {
      id: "is-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: sponsorlu çalışma",
      detail:
        "İzlanda’da çoğu rota iş teklifine dayanır. İlk iş: iş teklifin ve sözleşmen var mı netleştir.",
    },
    {
      id: "is-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme",
      detail: "Pozisyon, maaş ve görev tanımı net ve tutarlı olmalı.",
    },
    {
      id: "is-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail: "Pasaport + sözleşme + (gerekirse) eğitim/deneyim kanıtı.",
    },
    {
      id: "is-work-04-apply",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Başvuru (resmi sistem)",
      detail: "Başvuru adımı resmi portal üzerinden ilerler (rotaya göre).",
    },
    {
      id: "is-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri (varsa)",
      detail: "Rotaya göre randevu/biyometri adımı olabilir. Resmi yönlendirmeyi takip edin.",
    },
    {
      id: "is-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "İzlanda’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

