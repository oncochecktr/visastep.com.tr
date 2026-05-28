import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const HUNGARY_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "HU",
  countryName: "Macaristan",
  title: "Macaristan — çalışma izni yol haritası",
  subtitle:
    "Macaristan’da temel mantık: iş teklifi → resmi başvuru (NDGAP/OIF) → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:hungary:v1",
  assessmentHref: "/degerlendirme/uzun-donem/macaristan/calisma-izni",
  steps: [
    {
      id: "hu-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: sponsorlu mu, Blue Card mı?",
      detail:
        "İlk iş: profilini doğru rotaya oturtmak. Yüksek nitelikteysen EU Blue Card seçenek olabilir.",
    },
    {
      id: "hu-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme + işveren evrakları",
      detail:
        "Sponsorlu rotalarda sözleşme ve işveren evrakı sürecin omurgasıdır. Maaş/pozisyon tutarlı olmalı.",
    },
    {
      id: "hu-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + rota özel evraklar (diploma/deneyim vb.). Resmi listeye göre eksiksiz hazırla.",
    },
    {
      id: "hu-work-04-apply",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Resmi başvuru (NDGAP / OIF)",
      detail: "Başvuru adımları resmi otorite üzerinden yürür. Doğru kategori seçimi kritik.",
    },
    {
      id: "hu-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Rotaya göre randevu/biyometri adımı olur. Resmi yönlendirmeyi takip et.",
    },
    {
      id: "hu-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Macaristan’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

