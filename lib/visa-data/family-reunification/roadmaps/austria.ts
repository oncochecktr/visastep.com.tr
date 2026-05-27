import type { CountryRoadmap } from "./types";
import { roadmapStorageKey } from "./storage";

export const AUSTRIA_SPOUSE_ROADMAP: CountryRoadmap = {
  countryCode: "at",
  countryName: "Avusturya",
  title: "Avusturya evli eş birleşimi — yol haritası",
  subtitle:
    "Çoğu rota: sponsor RWR/AB Mavi Kart sahibi → eş RWR+ başvurur. İlk başvuru Türkiye'de konsolosluk/VFS; A1 Almanca genelde zorunlu.",
  storageKey: roadmapStorageKey("at"),
  assessmentHref: "/degerlendirme/uzun-donem/avusturya/aile-birlesimi",
  steps: [
    {
      id: "at-01-sponsor",
      order: 1,
      icon: "check",
      actorLabel: "Avusturya'daki eş — 1. adım",
      actor: "sponsor_abroad",
      headline: "Sponsor oturma statüsünü netleştir",
      detail:
        "RWR kartı, AB Mavi Kart veya Avusturya vatandaşı eş — rota buna göre değişir. RWR+ için sponsorun geçerli oturma belgesi şart.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/avusturya/aile-birlesimi",
        label: "Uygunluk testi",
      },
    },
    {
      id: "at-02-sponsor-docs",
      order: 2,
      icon: "folder",
      actorLabel: "Avusturya'daki eş — 2. adım",
      actor: "sponsor_abroad",
      headline: "Gelir + konut belgelerini hazırla",
      detail:
        "Maaş bordroları, iş sözleşmesi, kira/mülkiyet, oturma kartı kopyası. Asgari geçim tutarı migration.gv.at güncel tablosundan doğrulanmalı.",
      officialLink: {
        href: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration-red-white-red-card/red-white-red-card-plus.html",
        label: "RWR+ şartları",
        external: true,
      },
    },
    {
      id: "at-03-a1",
      order: 3,
      icon: "study",
      actorLabel: "Türkiye'deki eş — hazırlık",
      actor: "applicant_tr",
      headline: "A1 Almanca sertifikası (çoğu rota)",
      detail:
        "İlk aile birleşimi başvurusunda A1 genelde zorunlu (Goethe / ÖSD). Avusturya vatandaşı eş rotasında konsolosluk listesine göre farklı olabilir.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/avusturya/aile-birlesimi",
        label: "Dil şartı kontrolü",
      },
    },
    {
      id: "at-04-documents",
      order: 4,
      icon: "document",
      actorLabel: "Türkiye'deki eş — 1. adım",
      actor: "applicant_tr",
      headline: "Evrakları topla (apostil + Almanca tercüme)",
      detail:
        "Evlilik, doğum, pasaport; yabancı belgeler yeminli Almanca tercüme. Eş 21 yaş üstü olmalı.",
      visastepLink: {
        href: "/basvuru/uzun-donem/avusturya/partner",
        label: "Başvuru formu hazırlığı",
      },
    },
    {
      id: "at-05-appointment",
      order: 5,
      icon: "calendar",
      actorLabel: "Türkiye'deki eş — 2. adım",
      actor: "applicant_tr",
      headline: "VFS / konsolosluk randevusu",
      detail: "İlk başvuru genelde şahsen — İstanbul GK veya VFS Global. Biyometri alınır.",
      officialLink: {
        href: "https://visa.vfsglobal.com/tur/en/aut",
        label: "VFS Avusturya Türkiye",
        external: true,
      },
    },
    {
      id: "at-06-submit",
      order: 6,
      icon: "consulate",
      actorLabel: "Türkiye'deki eş — 3. adım",
      actor: "applicant_tr",
      headline: "Dosyayı teslim et",
      detail:
        "Başvuru konsolosluğa iletilir → Avusturya eyalet makamı (Landesbehörde) inceler. Eksik evrak süreyi uzatır.",
    },
    {
      id: "at-07-wait",
      order: 7,
      icon: "wait",
      actorLabel: "Karar",
      actor: "applicant_tr",
      headline: "Onay bekle — vize / oturum belgesi",
      detail: "Onay sonrası D vizesi veya oturma belgesi pasaporta — yalnızca Avusturya'ya giriş için geçerli olabilir.",
    },
    {
      id: "at-08-arrival",
      order: 8,
      icon: "travel",
      actorLabel: "Avusturya'ya giriş",
      actor: "after_arrival",
      headline: "Avusturya'ya gir + kayıt",
      detail: "RWR+ ile çalışma hakkı geniş; belediye kaydı ve adres kayıt işlemlerini tamamlayın.",
    },
  ],
};
