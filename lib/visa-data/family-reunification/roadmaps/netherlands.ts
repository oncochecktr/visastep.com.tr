import type { CountryRoadmap } from "./types";
import { roadmapStorageKey } from "./storage";

export const NETHERLANDS_SPOUSE_ROADMAP: CountryRoadmap = {
  countryCode: "nl",
  countryName: "Hollanda",
  title: "Hollanda evli eş birleşimi — yol haritası",
  subtitle:
    "Hollanda'da IND (Göç Dairesi) merkezdedir. Önce büyükelçilikte MVV randevusu, sonra Form 9511 ile IND'ye posta.",
  storageKey: roadmapStorageKey("nl"),
  assessmentHref: "/degerlendirme/uzun-donem/hollanda/aile-birlesimi",
  steps: [
    {
      id: "nl-01-sponsor",
      order: 1,
      icon: "check",
      actorLabel: "Hollanda'daki eş — 1. adım",
      actor: "sponsor_abroad",
      headline: "Sponsor şartlarını kontrol et",
      detail:
        "Hollanda'daki eşin geliri IND eşiğini karşılamalı, uygun konut olmalı. Türkiye'deki eş için A1 (inburgering) çoğu rotada gerekir.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/hollanda/aile-birlesimi",
        label: "Uygunluk testi",
      },
    },
    {
      id: "nl-02-a1",
      order: 2,
      icon: "study",
      actorLabel: "Türkiye'deki eş — hazırlık",
      actor: "applicant_tr",
      headline: "A1 dil sınavı (gerekirse)",
      detail:
        "Inburgeringsexamen A1 veya muafiyet. Sınav sonucu olmadan MVV süreci riskli — testte durumunuza bakın.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/hollanda/aile-birlesimi",
        label: "Dil şartı kontrolü",
      },
    },
    {
      id: "nl-03-mvv-appointment",
      order: 3,
      icon: "calendar",
      actorLabel: "Türkiye'deki eş — 1. adım",
      actor: "applicant_tr",
      headline: "MVV randevusu al (büyükelçilik)",
      detail:
        "Netherlands Worldwide üzerinden Ankara veya İstanbul'da randevu. Bu ilk resmi temas — vize değil, MVV sürecinin başlangıcı.",
      officialLink: {
        href: "https://www.netherlandsworldwide.nl/country/turkiye/tr",
        label: "Netherlands Worldwide Türkiye",
        external: true,
      },
    },
    {
      id: "nl-04-v-number",
      order: 4,
      icon: "reference",
      actorLabel: "Türkiye'deki eş — randevuda",
      actor: "applicant_tr",
      headline: "V-numarası al (IND dosya numarası)",
      detail:
        "Randevuda konsolosluk V-numarasını verir. Form 9511 üst kısmına yazılır; IND postası ve harç için zorunlu.",
    },
    {
      id: "nl-05-form9511",
      order: 5,
      icon: "document",
      actorLabel: "Türkiye'deki eş — 2. adım",
      actor: "applicant_tr",
      headline: "Form 9511 doldur + belgeleri topla",
      detail: "Evli eş birleşimi için resmi form. Evlilik, pasaport, sponsor belgeleri, A1 sertifikası vb.",
      visastepLink: {
        href: "/basvuru/uzun-donem/hollanda/partner",
        label: "VisaStep'te Form 9511",
      },
      officialLink: {
        href: "https://ind.nl/en/forms/9511.pdf",
        label: "Resmi Form 9511 PDF",
        external: true,
      },
    },
    {
      id: "nl-06-ind-post",
      order: 6,
      icon: "post",
      actorLabel: "Türkiye'deki eş — 3. adım",
      actor: "applicant_tr",
      headline: "3 hafta içinde IND'ye postala",
      detail:
        "Form + ekler Ter Apel posta merkezine. Orijinal belge göndermeyin — okunaklı kopya. Harç: IBAN NL31INGB0705005356, referans V-numarası.",
      officialLink: {
        href: "https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad",
        label: "IND — yurtdışından başvuru",
        external: true,
      },
    },
    {
      id: "nl-07-wait-ind",
      order: 7,
      icon: "wait",
      actorLabel: "IND kararı",
      actor: "sponsor_abroad",
      headline: "IND işlemi (~3 ay hedef)",
      detail: "IND değerlendirir; onay sonrası MVV alınır. Mülteci ailesi rotasında süre farklı olabilir.",
    },
    {
      id: "nl-08-mvv-travel",
      order: 8,
      icon: "travel",
      actorLabel: "Hollanda'ya giriş",
      actor: "after_arrival",
      headline: "MVV ile Hollanda'ya gir + oturum tamamla",
      detail: "MVV (geçici giriş vizesi) ile giriş; ardından oturum kartı ve kayıt işlemleri.",
    },
  ],
};
