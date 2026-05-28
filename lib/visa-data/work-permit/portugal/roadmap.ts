import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const PORTUGAL_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "PT",
  countryName: "Portekiz",
  title: "Portekiz — çalışma izni yol haritası",
  subtitle: "Portekiz’de ana rota sponsorlu çalışmadır: iş teklifi → evrak → randevu → sonuç → giriş/oturum.",
  storageKey: "work-permit:portugal:v1",
  assessmentHref: "/degerlendirme/uzun-donem/portekiz/calisma-izni",
  steps: [
    {
      id: "pt-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Önce rota seç: sponsorlu mu, Blue Card mı?",
      detail:
        "Portekiz’de en yaygın yol sponsorlu çalışma. Yüksek nitelikteysen EU Blue Card seçenek olabilir. İlk iş: profilini doğru rotaya oturtmak.",
    },
    {
      id: "pt-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme + işveren evrakları",
      detail:
        "Sponsorlu rotalarda iş sözleşmesi ve işveren evrakı sürecin omurgasıdır. Pozisyon, maaş ve görev tanımı tutarlı olmalı.",
    },
    {
      id: "pt-work-03-core-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport, adli sicil, sağlık sigortası ve rota özel evraklar (diploma/deneyim vb.). Belgelerde tutarlılık kritik.",
    },
    {
      id: "pt-work-04-appointment",
      order: 4,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu (konsolosluk / vize merkezi)",
      detail:
        "Başvurular genelde randevu ile ilerler. Kanal ve güncel adımlar resmi duyurular üzerinden doğrulanır.",
    },
    {
      id: "pt-work-05-processing",
      order: 5,
      icon: "wait",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "İnceleme ve karar",
      detail:
        "Süreler rotaya ve yoğunluğa göre değişir. Takip için resmi kanalları kontrol edin.",
    },
    {
      id: "pt-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Portekiz’de",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra kayıt ve oturum adımları başlar. Adres bildirimi ve oturum kartı süreçleri ülke içi prosedüre göre yürür.",
    },
  ],
};

