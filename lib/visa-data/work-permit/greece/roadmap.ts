import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const GREECE_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "GR",
  countryName: "Yunanistan",
  title: "Yunanistan — çalışma izni yol haritası",
  subtitle:
    "Yunanistan’da temel mantık: iş teklifi → resmi başvuru → randevu/biyometri → sonuç → giriş/oturum.",
  storageKey: "work-permit:greece:v1",
  assessmentHref: "/degerlendirme/uzun-donem/yunanistan/calisma-izni",
  steps: [
    {
      id: "gr-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: sponsorlu mu, Blue Card mı?",
      detail:
        "İlk iş: profilini doğru rotaya oturtmak. Yüksek nitelikteysen EU Blue Card seçenek olabilir.",
    },
    {
      id: "gr-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme + işveren evrakları",
      detail:
        "Sponsorlu rotalarda sözleşme ve işveren evrakı sürecin omurgasıdır. Maaş/pozisyon tutarlı olmalı.",
    },
    {
      id: "gr-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail:
        "Pasaport + sözleşme + rota özel evraklar (diploma/deneyim vb.). Resmi listeye göre eksiksiz hazırla.",
    },
    {
      id: "gr-work-04-apply",
      order: 4,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Resmi başvuru (Yunanistan)",
      detail: "Başvuru adımları resmi otorite üzerinden yürür. Doğru kategori seçimi kritik.",
    },
    {
      id: "gr-work-05-bio",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & biyometri",
      detail: "Rotaya göre randevu/biyometri adımı olur. Resmi yönlendirmeyi takip et.",
    },
    {
      id: "gr-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Yunanistan’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Girişten sonra yerel kayıt ve oturum kartı adımları olur. Resmi yönlendirmelere göre ilerle.",
    },
  ],
};

