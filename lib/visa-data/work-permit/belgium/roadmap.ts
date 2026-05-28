import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const BELGIUM_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "BE",
  countryName: "Belçika",
  title: "Belçika — çalışma izni yol haritası",
  subtitle: "Belçika çoğunlukla sponsor odaklıdır: işveren + (bölge) süreci → konsolosluk/VFS → oturum.",
  storageKey: "work-permit:belgium:v1",
  assessmentHref: "/degerlendirme/uzun-donem/belcika/calisma-izni",
  steps: [
    {
      id: "be-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Önce rota seç: Single Permit mi Blue Card mı?",
      detail:
        "Belçika’da ana rota sponsorlu Single Permit’tir. Yüksek nitelikteysen Blue Card seçenek olabilir. İlk iş: profilini doğru sınıfa koymak.",
    },
    {
      id: "be-work-02-sponsor",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İşveren süreci: sponsor ve izin adımları",
      detail:
        "Belçika’da süreç çoğunlukla işveren tarafında başlar. Bazı adımlar bölgeye göre yürür; işveren evrakları ve iş tanımı kritik.",
    },
    {
      id: "be-work-03-core-docs",
      order: 3,
      icon: "document",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak setini tamamla",
      detail:
        "Pasaport, adli sicil, sağlık sigortası ve rota özel evraklar (diploma/maaş eşiği vb.). Evraklar tutarlı olmalı.",
    },
    {
      id: "be-work-04-appointment",
      order: 4,
      icon: "consulate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Konsolosluk / VFS randevusu",
      detail:
        "Türkiye’den başvurularda randevu ve biyometri adımı olur. Kanal (VFS vb.) ülke duyurusuna göre doğrulanır.",
    },
    {
      id: "be-work-05-wait",
      order: 5,
      icon: "wait",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "İnceleme ve karar",
      detail:
        "Süreler rota ve kurum yoğunluğuna göre değişir. Takip için resmi kanalları kontrol edin.",
    },
    {
      id: "be-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Belçika’da",
      headline: "Giriş + kayıt + oturum kartı",
      detail:
        "Giriş sonrası kayıt (adres/komün) ve oturum kartı adımları başlar. İşe başlama ve yerel kayıtlar önemlidir.",
    },
  ],
};

