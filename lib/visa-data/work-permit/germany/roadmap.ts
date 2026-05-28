import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const GERMANY_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "DE",
  countryName: "Almanya",
  title: "Almanya — çalışma izni yol haritası",
  subtitle:
    "Basit mantık: iş teklifi → nitelik/denklik → resmi başvuru → vize → giriş → oturum kartı.",
  storageKey: "work-permit:germany:v1",
  assessmentHref: "/degerlendirme/uzun-donem/almanya/calisma-izni",
  steps: [
    {
      id: "de-work-01-offer",
      order: 1,
      icon: "check",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "İş teklifi / sözleşme",
      detail: "Almanya çalışma rotalarında en temel parça: yazılı iş teklifi ve net rol.",
    },
    {
      id: "de-work-02-qual",
      order: 2,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Nitelik & denklik (işe göre)",
      detail: "Bazı mesleklerde denklik zorunlu olur. Blue Card’da maaş eşiği de kritiktir.",
    },
    {
      id: "de-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek evrak seti",
      detail: "Pasaport + sözleşme + nitelik belgeleri + adli sicil vb. Resmi listeye göre.",
    },
    {
      id: "de-work-04-apply",
      order: 4,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & başvuru (TR)",
      detail: "Genelde iDATA / konsolosluk randevusu ile ulusal vize başvurusu yapılır.",
    },
    {
      id: "de-work-05-entry",
      order: 5,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Almanya’da",
      headline: "Giriş + kayıt + oturum kartı",
      detail: "Girişten sonra adres kaydı ve yabancılar dairesi oturum kartı adımları olur.",
    },
  ],
};

