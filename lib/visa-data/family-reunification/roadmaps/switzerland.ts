import type { CountryRoadmap } from "./types";
import { roadmapStorageKey } from "./storage";

export const SWITZERLAND_SPOUSE_ROADMAP: CountryRoadmap = {
  countryCode: "ch",
  countryName: "İsviçre",
  title: "İsviçre evli eş birleşimi — yol haritası",
  subtitle:
    "Sponsor B/C izni veya İsviçre vatandaşı → eş oturma izni. Kanton dili (DE/FR/IT) A1 veya dil kursu kaydı; başvuru büyükelçilik/VFS.",
  storageKey: roadmapStorageKey("ch"),
  assessmentHref: "/degerlendirme/uzun-donem/isvicre/aile-birlesimi",
  steps: [
    {
      id: "ch-01-sponsor",
      order: 1,
      icon: "check",
      actorLabel: "İsviçre'deki eş — 1. adım",
      actor: "sponsor_abroad",
      headline: "Sponsor izin türünü netleştir",
      detail:
        "B (oturma) veya C (yerleşim) izni, İsviçre vatandaşı veya AB/AEA — rota ve dil şartı buna göre değişir. L izni ile aile birleşimi genelde kısıtlıdır.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/isvicre/aile-birlesimi",
        label: "Uygunluk testi",
      },
    },
    {
      id: "ch-02-sponsor-docs",
      order: 2,
      icon: "folder",
      actorLabel: "İsviçre'deki eş — 2. adım",
      actor: "sponsor_abroad",
      headline: "Gelir + konut belgelerini hazırla",
      detail:
        "Sosyal yardıma bağımlı olmamalı; yeterli gelir ve uygun konut (oda sayısı kuralı). Kira sözleşmesi veya tapu, maaş bordroları.",
      officialLink: {
        href: "https://www.sem.admin.ch/sem/en/home/themen/familiennachzug.html",
        label: "SEM aile birleşimi",
        external: true,
      },
    },
    {
      id: "ch-03-language",
      order: 3,
      icon: "study",
      actorLabel: "Türkiye'deki eş — hazırlık",
      actor: "applicant_tr",
      headline: "Kanton dili — A1 veya dil kursu",
      detail:
        "B/C izinli yabancının eşi: kanton dilinde sözlü A1 veya onaylı dil kursuna kayıt. İsviçre vatandaşı eşinde giriş için dil şartı genelde yok.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/isvicre/aile-birlesimi",
        label: "Dil şartı kontrolü",
      },
    },
    {
      id: "ch-04-documents",
      order: 4,
      icon: "document",
      actorLabel: "Türkiye'deki eş — 1. adım",
      actor: "applicant_tr",
      headline: "Evrakları topla (apostil + tercüme)",
      detail:
        "Evlilik, doğum, pasaport; belgeler kanton dilinde (Almanca/Fransızca/İtalyanca) yeminli tercüme.",
      visastepLink: {
        href: "/basvuru/uzun-donem/isvicre/partner",
        label: "Başvuru formu hazırlığı",
      },
    },
    {
      id: "ch-05-appointment",
      order: 5,
      icon: "calendar",
      actorLabel: "Türkiye'deki eş — 2. adım",
      actor: "applicant_tr",
      headline: "Büyükelçilik / VFS randevusu",
      detail: "Ankara büyükelçiliği veya VFS Global — randevu zorunlu.",
      officialLink: {
        href: "https://visa.vfsglobal.com/tur/en/che",
        label: "VFS İsviçre Türkiye",
        external: true,
      },
    },
    {
      id: "ch-06-submit",
      order: 6,
      icon: "consulate",
      actorLabel: "Türkiye'deki eş — 3. adım",
      actor: "applicant_tr",
      headline: "Dosyayı teslim et",
      detail:
        "Temsilcilik giriş şartlarını kontrol eder; oturma izni kararı kanton göç makamında verilir.",
    },
    {
      id: "ch-07-wait",
      order: 7,
      icon: "wait",
      actorLabel: "Karar",
      actor: "applicant_tr",
      headline: "Kanton onayı bekle",
      detail: "Onay sonrası vize/izin — İsviçre'ye giriş. Dil şartı sonradan kanton tarafından da istenebilir.",
    },
    {
      id: "ch-08-arrival",
      order: 8,
      icon: "travel",
      actorLabel: "İsviçre'ye giriş",
      actor: "after_arrival",
      headline: "İsviçre'ye gir + kayıt",
      detail: "Belediye kaydı, adres bildirimi; izin yenilemede A1 kanıtı gerekebilir.",
    },
  ],
};
