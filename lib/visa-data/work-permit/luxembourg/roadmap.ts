import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const LUXEMBOURG_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "LU",
  countryName: "Lüksemburg",
  title: "Lüksemburg — çalışma izni yol haritası",
  subtitle:
    "Lüksemburg’da temel mantık: iş teklifi → resmi başvuru (Guichet.lu) → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:luxembourg:v1",
  assessmentHref: "/degerlendirme/uzun-donem/luksemburg/calisma-izni",
  steps: [
    {
      id: "lu-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: sponsorlu mu, Blue Card mı?",
      detail:
        "İlk iş: profilini doğru rotaya oturtmak. Yüksek nitelikteysen EU Blue Card seçenek olabilir.",
    },
    {
      id: "lu-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme + işveren evrakları",
      detail:
        "Sponsorlu rotalarda sözleşme ve işveren evrakı sürecin omurgasıdır. Maaş/pozisyon tutarlı olmalı.",
    },
    {
      id: "lu-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + rota özel evraklar (diploma/deneyim vb.). Resmi listeye göre eksiksiz hazırla.",
    },
    {
      id: "lu-work-04-apply",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Resmi başvuru (Guichet.lu)",
      detail: "Başvuru adımları resmi portal üzerinden yürür. Doğru kategori seçimi kritik.",
    },
    {
      id: "lu-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Rotaya göre randevu/biyometri adımı olur. Resmi yönlendirmeyi takip et.",
    },
    {
      id: "lu-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Lüksemburg’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

