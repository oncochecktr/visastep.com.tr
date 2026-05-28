import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const CZECHIA_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "CZ",
  countryName: "Çekya",
  title: "Çekya — çalışma izni yol haritası",
  subtitle: "Çekya daha sistematik ve sponsor odaklıdır: önce doğru rota, sonra evrak ve başvuru adımları.",
  storageKey: "work-permit:czechia:v1",
  assessmentHref: "/degerlendirme/uzun-donem/cekya/calisma-izni",
  steps: [
    {
      id: "cz-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Önce rota seç: Employee Card mı, Blue Card mı?",
      detail:
        "Çekya’da ana sistem Employee Card’dır (oturum + çalışma birleşik). Yüksek nitelikteysen Blue Card da seçenek olabilir. Kısa dönem için seasonal/short-term ayrı değerlendirilir.",
    },
    {
      id: "cz-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren / ajans",
      headline: "İş teklifi + sponsorluk netleşsin",
      detail:
        "Çekya’da sponsorlu sistem baskındır. Ajans modeli çok yaygın olabilir: işe alım ajansı ve işgücü sağlayıcılar sürecin omurgasını oluşturur.",
    },
    {
      id: "cz-work-03-accommodation",
      order: 3,
      icon: "document",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Konaklama kanıtını hazırlayın",
      detail:
        "Employee Card başvurularında konaklama kanıtı sıkça zorunlu parçadır. Ajans/işveren bazen konaklama planını sağlar; yine de belgenin formatı önemlidir.",
    },
    {
      id: "cz-work-04-core-docs",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak setini tamamla",
      detail:
        "Pasaport, fotoğraf, başvuru formu, iş sözleşmesi, konaklama kanıtı ve işe göre eğitim/deneyim belgeleri. Evraklar tutarlı olmalı.",
    },
    {
      id: "cz-work-05-appointment",
      order: 5,
      icon: "consulate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Konsolosluk / vize merkezi randevusu",
      detail:
        "Genelde Çek Konsolosluğu/Büyükelçiliği veya resmi vize merkezi üzerinden ilerlenir. Randevu ve başvuru kanalı rotaya göre değişebilir.",
    },
    {
      id: "cz-work-06-wait",
      order: 6,
      icon: "wait",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "İnceleme ve karar süreci",
      detail:
        "Süreler yoğunluk ve rota türüne göre değişir. Başvuru takipleri resmi sistemler üzerinden yapılır; güncel durum resmi kaynaktan doğrulanır.",
    },
    {
      id: "cz-work-07-arrival",
      order: 7,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Çekya’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra oturum kartı ve kayıt süreçleri başlar. İşe başlama, adres bildirimi ve kart teslimi adımları ülke içi prosedüre göre yürür.",
    },
  ],
};

