import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const LITHUANIA_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "LT",
  countryName: "Litvanya",
  title: "Litvanya — çalışma izni yol haritası",
  subtitle:
    "Litvanya’da temel mantık: iş teklifi → resmi başvuru (Migration Department) → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:lithuania:v1",
  assessmentHref: "/degerlendirme/uzun-donem/litvanya/calisma-izni",
  steps: [
    {
      id: "lt-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: sponsorlu mu, Blue Card mı?",
      detail:
        "İlk iş: profilini doğru rotaya oturtmak. Yüksek nitelikteysen EU Blue Card seçenek olabilir.",
    },
    {
      id: "lt-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme + işveren evrakları",
      detail:
        "Sponsorlu rotalarda sözleşme ve işveren evrakı sürecin omurgasıdır. Maaş/pozisyon tutarlı olmalı.",
    },
    {
      id: "lt-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + rota özel evraklar (diploma/deneyim vb.). Resmi listeye göre eksiksiz hazırla.",
    },
    {
      id: "lt-work-04-apply",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Resmi başvuru (Migration Department)",
      detail: "Başvuru adımları resmi otorite üzerinden yürür. Doğru kategori seçimi kritik.",
    },
    {
      id: "lt-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Rotaya göre randevu/biyometri adımı olur. Resmi yönlendirmeyi takip et.",
    },
    {
      id: "lt-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Litvanya’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

