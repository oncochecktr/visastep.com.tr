import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const AUSTRIA_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "AT",
  countryName: "Avusturya",
  title: "Avusturya — çalışma izni yol haritası",
  subtitle: "Basit mantık: rota seç (RWR/Blue Card) → evrak → resmi başvuru → vize → giriş → kart.",
  storageKey: "work-permit:austria:v1",
  assessmentHref: "/degerlendirme/uzun-donem/avusturya/calisma-izni",
  steps: [
    {
      id: "at-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Rota seç: RWR mı, Blue Card mı?",
      detail: "İlk iş doğru kategori. RWR puanlama/kategori; Blue Card maaş eşiği odaklı.",
    },
    {
      id: "at-work-02-offer",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren",
      headline: "İş teklifi / sözleşme (rotaya göre)",
      detail: "Çoğu senaryoda sözleşme gerekir; bazı kategoriler farklı çalışabilir.",
    },
    {
      id: "at-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail: "Pasaport + sözleşme + diploma/deneyim + adli sicil vb. Resmi listeye göre.",
    },
    {
      id: "at-work-04-apply",
      order: 4,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & başvuru (TR)",
      detail: "Genelde konsolosluk/VFS üzerinden ulusal vize başvurusu yapılır.",
    },
    {
      id: "at-work-05-arrival",
      order: 5,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Avusturya’da",
      headline: "Giriş + kayıt + kart",
      detail: "Girişten sonra yerel kayıt ve RWR/oturum kartı adımları olur.",
    },
  ],
};

