import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const CROATIA_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "HR",
  countryName: "Hırvatistan",
  title: "Hırvatistan — çalışma izni yol haritası",
  subtitle:
    "Hırvatistan’da temel mantık: iş teklifi → resmi başvuru (MUP) → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:croatia:v1",
  assessmentHref: "/degerlendirme/uzun-donem/hirvatistan/calisma-izni",
  steps: [
    {
      id: "hr-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: sponsorlu mu, Blue Card mı?",
      detail:
        "İlk iş: profilini doğru rotaya oturtmak. Yüksek nitelikteysen EU Blue Card seçenek olabilir.",
    },
    {
      id: "hr-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme + işveren evrakları",
      detail:
        "Sponsorlu rotalarda sözleşme ve işveren evrakı sürecin omurgasıdır. Maaş/pozisyon tutarlı olmalı.",
    },
    {
      id: "hr-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + rota özel evraklar (diploma/deneyim vb.). Resmi listeye göre eksiksiz hazırla.",
    },
    {
      id: "hr-work-04-apply",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Resmi başvuru (MUP)",
      detail: "Başvuru adımları resmi otorite üzerinden yürür. Doğru kategori seçimi kritik.",
    },
    {
      id: "hr-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Rotaya göre randevu/biyometri adımı olur. Resmi yönlendirmeyi takip et.",
    },
    {
      id: "hr-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Hırvatistan’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

