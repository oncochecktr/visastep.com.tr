import type { CountryRoadmap } from "./types";
import { roadmapStorageKey } from "./storage";

export const GERMANY_SPOUSE_ROADMAP: CountryRoadmap = {
  countryCode: "de",
  countryName: "Almanya",
  title: "Almanya evli eş birleşimi — yol haritası",
  subtitle:
    "Almanya'da süreç konsolosluk odaklıdır. Türkiye'deki eş başvurur; Almanya'daki eş belgeleri hazırlar.",
  storageKey: roadmapStorageKey("de"),
  assessmentHref: "/degerlendirme/uzun-donem/almanya/aile-birlesimi",
  steps: [
    {
      id: "de-01-sponsor-docs",
      order: 1,
      icon: "folder",
      actorLabel: "Almanya'daki eş — 1. adım",
      actor: "sponsor_abroad",
      headline: "Sponsor belgelerini hazırla",
      detail:
        "Pasaport/kimlik, oturum veya vatandaşlık belgesi, iş sözleşmesi, maaş bordroları, kira sözleşmesi, vergi beyanı — eşin statüsüne göre liste değişir.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/almanya/aile-birlesimi",
        label: "Uygunluk testi + evrak listesi",
      },
    },
    {
      id: "de-02-a1",
      order: 2,
      icon: "study",
      actorLabel: "Türkiye'deki eş — hazırlık",
      actor: "applicant_tr",
      headline: "A1 Almanca sertifikası al",
      detail:
        "Goethe Start Deutsch 1 veya ÖSD Grundstufe Deutsch 1 — en fazla 12 ay eski, aslı ibraz. Çoğu eş birleşimi rotasında zorunlu.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/almanya/aile-birlesimi",
        label: "Dil şartı kontrolü",
      },
    },
    {
      id: "de-03-channel",
      order: 3,
      icon: "web",
      actorLabel: "Türkiye'deki eş — 1. adım",
      actor: "applicant_tr",
      headline: "Başvuru kanalını seç + randevu al",
      detail:
        "Eşin statüsüne göre digital.diplo.de (konsolosluk portalı) veya iDATA. Yanlış kanal gecikme sebebidir — testte kanalınızı görün.",
      officialLink: {
        href: "https://digital.diplo.de/",
        label: "digital.diplo.de",
        external: true,
      },
    },
    {
      id: "de-04-form-docs",
      order: 4,
      icon: "document",
      actorLabel: "Türkiye'deki eş — 2. adım",
      actor: "applicant_tr",
      headline: "Başvuru formu + evrakları tamamla",
      detail:
        "Resmi başvuru formu, evlilik cüzdanı (Almanca tercüme), pasaport, A1, sponsor belgeleri. Orijinal + 2 fotokopi kuralı.",
      officialLink: {
        href: "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2769600-2769600",
        label: "Resmi bilgi notu 01F",
        external: true,
      },
    },
    {
      id: "de-05-submit",
      order: 5,
      icon: "consulate",
      actorLabel: "Türkiye'deki eş — 3. adım",
      actor: "applicant_tr",
      headline: "Randevuda teslim et + mülakat",
      detail: "Biyometri, harç, belge kontrolü. Eksik evrak ret veya ek süre demektir.",
      officialLink: {
        href: "https://www.idata.com.tr/de/tr/",
        label: "iDATA (gerekirse)",
        external: true,
      },
    },
    {
      id: "de-06-wait",
      order: 6,
      icon: "wait",
      actorLabel: "Konsolosluk kararı",
      actor: "applicant_tr",
      headline: "Vize kararını bekle",
      detail: "Süre konsolosluğa göre değişir. Onay sonrası pasaporta vize yapıştırılır.",
    },
    {
      id: "de-07-arrival",
      order: 7,
      icon: "travel",
      actorLabel: "Almanya'ya giriş",
      actor: "after_arrival",
      headline: "Almanya'ya gir + kayıt işlemleri",
      detail: "Aile birleşimi vizesi ile giriş; adres kaydı ve oturum adımları (eş statüsüne göre).",
    },
  ],
};
