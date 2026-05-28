import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const USA_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "US",
  countryName: "ABD",
  title: "ABD — çalışma vizesi yol haritası (özet)",
  subtitle:
    "Basit mantık: doğru vize kategorisi → sponsor/petition (çoğu rota) → DS‑160 → konsolosluk görüşmesi → vize → giriş.",
  storageKey: "work-permit:usa:v1",
  assessmentHref: "/degerlendirme/uzun-donem/abd/calisma-izni",
  steps: [
    {
      id: "us-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Vize kategorisini seç (H‑1B / L‑1 / O‑1 …)",
      detail: "ABD’de tek bir “çalışma izni” yok. En kritik şey doğru kategori.",
    },
    {
      id: "us-work-02-sponsor",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren / Sponsor",
      headline: "Sponsor/petition (çoğu rotada)",
      detail: "Birçok kategoride işveren/sponsor USCIS’e başvuru (petition) yapar.",
    },
    {
      id: "us-work-03-ds160",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "DS‑160 + evrak",
      detail: "DS‑160 formu ve kategoriye göre evrak seti hazırlanır.",
    },
    {
      id: "us-work-04-interview",
      order: 4,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu & konsolosluk görüşmesi",
      detail: "Randevu alınır ve görüşmeye gidilir (rotaya göre).",
    },
    {
      id: "us-work-05-decision",
      order: 5,
      icon: "check",
      actor: "after_arrival",
      actorLabel: "Sonuç",
      headline: "Vize sonucu",
      detail: "Sonuç ve pasaport teslim süreci takip edilir.",
    },
    {
      id: "us-work-06-entry",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "ABD’de",
      headline: "Giriş & statü",
      detail: "Girişte statü/I‑94 gibi adımlar kategoriye göre değişir.",
    },
  ],
};

