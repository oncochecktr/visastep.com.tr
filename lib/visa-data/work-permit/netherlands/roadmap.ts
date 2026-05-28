import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const NETHERLANDS_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "NL",
  countryName: "Hollanda",
  title: "Hollanda — çalışma izni yol haritası",
  subtitle: "Hollanda’da süreç çoğunlukla IND + sponsor işveren odaklıdır: önce işveren, sonra MVV/oturum adımları.",
  storageKey: "work-permit:netherlands:v1",
  assessmentHref: "/degerlendirme/uzun-donem/hollanda/calisma-izni",
  steps: [
    {
      id: "nl-work-01-route",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Önce rota seç: sponsorlu uzman mı, GVVA/TWV mi?",
      detail:
        "Hollanda’da birçok rota sponsor işveren üzerinden yürür. Highly Skilled, GVVA/TWV ve EU Blue Card gibi seçenekler var. İlk iş: profilini rotaya oturtmak.",
    },
    {
      id: "nl-work-02-sponsor",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren / sponsor",
      headline: "Sponsor işveren süreci",
      detail:
        "Sponsor işveren (veya ilgili kurum) başvuruyu IND’ye taşır. İş sözleşmesi, maaş ve rol tanımı bu adımın omurgasıdır.",
    },
    {
      id: "nl-work-03-docs",
      order: 3,
      icon: "folder",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Evrak setini hazırla",
      detail:
        "Pasaport, diploma/deneyim (rotaya göre), adli sicil ve diğer evraklar. Belgelerde tutarlılık kritik.",
    },
    {
      id: "nl-work-04-mvv",
      order: 4,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "MVV gerekiyorsa: randevu adımı",
      detail:
        "Bazı rotalarda MVV (giriş vizesi) adımı olabilir. Randevu ve kanal Netherlands Worldwide üzerinden doğrulanır.",
    },
    {
      id: "nl-work-05-decision",
      order: 5,
      icon: "wait",
      actor: "sponsor_abroad",
      actorLabel: "IND kararı",
      headline: "İnceleme ve karar",
      detail:
        "Süreler rotaya ve yoğunluğa göre değişir. Karar ve takip için IND rehberini kullanın.",
    },
    {
      id: "nl-work-06-arrival",
      order: 6,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "Hollanda’da",
      headline: "Giriş + kayıt + oturum kartı",
      detail:
        "Giriş sonrası kayıt (belediye) ve oturum kartı adımları başlar. İşe başlama ve adres kaydı önemlidir.",
    },
  ],
};

