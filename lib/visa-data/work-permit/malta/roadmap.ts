import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const MALTA_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "MT",
  countryName: "Malta",
  title: "Malta — çalışma izni yol haritası",
  subtitle:
    "Malta’da temel mantık: iş teklifi → resmi başvuru (Identità) → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:malta:v1",
  assessmentHref: "/degerlendirme/uzun-donem/malta/calisma-izni",
  steps: [
    {
      id: "mt-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: Single Permit mi, Blue Card mı?",
      detail:
        "İlk iş: profilini doğru rotaya oturtmak. Çoğu kişi için Single Permit ana rotadır. Yüksek nitelikteysen EU Blue Card seçenek olabilir.",
    },
    {
      id: "mt-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme + işveren evrakları",
      detail:
        "Sponsorlu rotalarda sözleşme ve işveren evrakı sürecin omurgasıdır. Maaş/pozisyon tutarlı olmalı.",
    },
    {
      id: "mt-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + rota özel evraklar (diploma/deneyim vb.). Resmi listeye göre eksiksiz hazırla.",
    },
    {
      id: "mt-work-04-apply",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Resmi başvuru (Identità)",
      detail: "Başvuru adımları resmi otorite üzerinden yürür. Doğru kategori seçimi kritik.",
    },
    {
      id: "mt-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Rotaya göre randevu/biyometri adımı olur. Resmi yönlendirmeyi takip et.",
    },
    {
      id: "mt-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Malta’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

