import type { CountryRoadmap } from "@/lib/visa-data/family-reunification/roadmaps/types";

export const SPAIN_WORK_ROADMAP: CountryRoadmap = {
  countryCode: "ES",
  countryName: "İspanya",
  title: "İspanya — çalışma izni yol haritası",
  subtitle: "Hangi profile hangi rota? Önce doğru yolu seç, sonra belge ve başvuru adımlarını takip et.",
  storageKey: "work-permit:spain:v1",
  assessmentHref: "/degerlendirme/uzun-donem/ispanya/calisma-izni",
  steps: [
    {
      id: "es-work-01-profile",
      order: 1,
      icon: "validate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Önce rota seç: hangi profile hangi yol?",
      detail:
        "İspanya için tek bir “çalışma izni” yok. 6 ana yol var: Highly Qualified (HQ), EU Blue Card, sponsorlu standart, sezonluk, Digital Nomad, Arraigo. İlk işin: profilini seçmek.",
    },
    {
      id: "es-work-02-sponsor",
      order: 2,
      icon: "check",
      actor: "sponsor_abroad",
      actorLabel: "İşveren / sponsor",
      headline: "Sponsor gerekiyorsa: iş teklifi + şirket evrakı",
      detail:
        "HQ/Blue Card/standart/sezonluk gibi sponsorlu rotalarda İspanyol şirket sponsor olur. İş sözleşmesi + şirket evrakları bu adımın omurgasıdır.",
    },
    {
      id: "es-work-03-core-docs",
      order: 3,
      icon: "document",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Çekirdek belge setini tamamla",
      detail:
        "Çoğu rotada ortak: pasaport, temiz sicil, sağlık sigortası, biyometri. HQ/Blue Card’da diploma/deneyim; Nomad’da gelir kanıtı; sponsorlu rotalarda iş kontratı beklenir.",
    },
    {
      id: "es-work-04-where-apply",
      order: 4,
      icon: "consulate",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Nereden başvurulur: dışarıdan mı içeriden mi?",
      detail:
        "Genelde Türkiye’den İspanya Konsolosluğu / BLS üzerinden. Bazı rotalarda (Nomad, HQ gibi) İspanya içinden legal statüyle başvuru mümkün olabilir — rotaya göre kontrol edilir.",
    },
    {
      id: "es-work-05-appointment",
      order: 5,
      icon: "calendar",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "Randevu + başvuru + biyometri",
      detail:
        "Randevuda evrak teslimi ve biyometri olur. Evraklar arasında tutarlılık çok kritik: iş/maaş/amaç birbiriyle çelişmesin.",
    },
    {
      id: "es-work-06-wait",
      order: 6,
      icon: "wait",
      actor: "applicant_tr",
      actorLabel: "Başvuran",
      headline: "İnceleme ve karar",
      detail:
        "Süreler rota ve kuruma göre değişir. HQ/Blue Card daha hızlı olabilse de ‘garanti’ değildir. Bu adımda resmi kaynak ve randevu sistemini takip et.",
    },
    {
      id: "es-work-07-arrival",
      order: 7,
      icon: "travel",
      actor: "after_arrival",
      actorLabel: "İspanya’da",
      headline: "Giriş + oturum adımları",
      detail:
        "Vize ile giriş sonrası kayıt ve oturum kartı (TIE vb.) süreçleri başlar. İlk haftalarda yapılacaklar ülke içi prosedüre göre değişir.",
    },
  ],
};

