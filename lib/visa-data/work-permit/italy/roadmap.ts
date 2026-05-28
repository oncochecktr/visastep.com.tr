import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const ITALY_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "IT",
  countryName: "İtalya",
  title: "İtalya — çalışma izni yol haritası",
  subtitle: "İtalya’da ana rota sponsorlu çalışmadır: iş teklifi → evrak → randevu → sonuç → giriş/oturum.",
  storageKey: "work-permit:italy:v1",
  assessmentHref: "/degerlendirme/uzun-donem/italya/calisma-izni",
  steps: [
    {
      id: "it-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Önce rota seç: sponsorlu mu, Blue Card mı?",
      detail:
        "İtalya’da en yaygın yol sponsorlu çalışma. Yüksek nitelikteysen EU Blue Card seçenek olabilir. İlk iş: profilini doğru rotaya oturtmak.",
    },
    {
      id: "it-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme + işveren evrakları",
      detail:
        "Sponsorlu rotalarda iş sözleşmesi ve işveren evrakı sürecin omurgasıdır. Pozisyon, maaş ve görev tanımı tutarlı olmalı.",
    },
    {
      id: "it-work-03-core-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport, adli sicil, sağlık sigortası ve rota özel evraklar (diploma/deneyim vb.). Belgelerde tutarlılık kritik.",
    },
    {
      id: "it-work-04-appointment",
      order: 4,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu (konsolosluk / vize merkezi)",
      detail:
        "Başvurular genelde randevu ile ilerler. Kanal ve güncel adımlar resmi duyurular üzerinden doğrulanır.",
    },
    {
      id: "it-work-05-processing",
      order: 5,
      icon: "wait",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "İnceleme ve karar",
      detail:
        "Süreler rotaya ve yoğunluğa göre değişir. Takip için resmi kanalları kontrol edin.",
    },
    {
      id: "it-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "İtalya’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra kayıt ve oturum adımları başlar. Adres bildirimi ve oturum kartı süreçleri ülke içi prosedüre göre yürür.",
    },
  ],
};

