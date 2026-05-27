import type { CountryRoadmap } from "./types";
import { roadmapStorageKey } from "./storage";

export const BELGIUM_SPOUSE_ROADMAP: CountryRoadmap = {
  countryCode: "be",
  countryName: "Belçika",
  title: "Belçika evli eş birleşimi — yol haritası",
  subtitle:
    "Belçika'daki eş önce şartları ve idari harcı tamamlar. Türkiye'deki eş Visa On Web (VOW) + VFS ile Visa D başvurur.",
  storageKey: roadmapStorageKey("be"),
  assessmentHref: "/degerlendirme/uzun-donem/belcika/aile-birlesimi",
  steps: [
    {
      id: "be-01-sponsor-check",
      order: 1,
      icon: "check",
      actorLabel: "Belçika'daki eş — 1. adım",
      actor: "sponsor_abroad",
      headline: "Sponsor şartları: oturum, gelir, konut",
      detail:
        "Eşin geçerli oturma belgesi (A/B/C kartı vb.), yeterli ve istikrarlı gelir ile aile için uygun konut olmalı. Belirsizse uygunluk testine girin.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/belcika/aile-birlesimi",
        label: "Uygunluk testi",
      },
    },
    {
      id: "be-02-admin-fee",
      order: 2,
      icon: "document",
      actorLabel: "Belçika'daki eş — 2. adım",
      actor: "sponsor_abroad",
      headline: "İdari harcı (retribution) öde — IBZ",
      detail:
        "Aile birleşimi için Belçika Göç Dairesi idari katkı payı vize başvurusundan önce ödenir. Güncel tutar ve IBAN dofi.ibz.be üzerinden doğrulanmalı.",
      officialLink: {
        href: "https://dofi.ibz.be/en/themes/ressortissants-dun-pays-tiers/regroupement-familial/visa-d-application-family-reunification",
        label: "IBZ — Visa D süreci",
        external: true,
      },
    },
    {
      id: "be-03-vow-account",
      order: 3,
      icon: "web",
      actorLabel: "Türkiye'deki eş — 1. adım",
      actor: "applicant_tr",
      headline: "Visa On Web hesabı aç",
      detail: "visaonweb.diplomatie.be üzerinde kullanıcı hesabı oluşturun. Başvuru türü: Visa D — aile birleşimi.",
      officialLink: {
        href: "https://visaonweb.diplomatie.be/",
        label: "Visa On Web",
        external: true,
      },
      visastepLink: {
        href: "/basvuru/uzun-donem/belcika/partner",
        label: "VisaStep'te VOW hazırlığı",
      },
    },
    {
      id: "be-04-vow-form",
      order: 4,
      icon: "document",
      actorLabel: "Türkiye'deki eş — 2. adım",
      actor: "applicant_tr",
      headline: "VOW formunu doldur + yazdır",
      detail:
        "Formu çevrimiçi tamamlayın, imzalayın ve yazdırın. Soru 30: Belçika'daki davet eden eş bilgileri. Evlilik ve sponsor belgelerini hazırlayın.",
      visastepLink: {
        href: "/basvuru/uzun-donem/belcika/partner",
        label: "Form hazırlığı",
      },
    },
    {
      id: "be-05-vfs",
      order: 5,
      icon: "calendar",
      actorLabel: "Türkiye'deki eş — 3. adım",
      actor: "applicant_tr",
      headline: "VFS randevusu al",
      detail: "VFS Global Türkiye üzerinden randevu. Randevu günü şahsen gidilir — biyometri (6 yaş+).",
      officialLink: {
        href: "https://visa.vfsglobal.com/tur/tr/bel",
        label: "VFS Belçika Türkiye",
        external: true,
      },
    },
    {
      id: "be-06-submit",
      order: 6,
      icon: "consulate",
      actorLabel: "Türkiye'deki eş — 4. adım",
      actor: "applicant_tr",
      headline: "Dosyayı teslim et (orijinal + 2 kopya)",
      detail:
        "VOW formu, pasaport, evlilik (apostil + FR/NL/DE tercüme), sponsor oturma ve gelir belgeleri. Yabancı belgeler apostilli ve tercümeli.",
    },
    {
      id: "be-07-wait",
      order: 7,
      icon: "wait",
      actorLabel: "Karar",
      actor: "applicant_tr",
      headline: "Vize kararını bekle",
      detail:
        "Standart süreç ~15 gün olabilir; dosya IBZ'ye giderse aylar sürebilir. Onay sonrası pasaporta Visa D yapıştırılır.",
    },
    {
      id: "be-08-arrival",
      order: 8,
      icon: "travel",
      actorLabel: "Belçika'ya giriş",
      actor: "after_arrival",
      headline: "Belçika'ya gir + belediye kaydı",
      detail: "90 günden uzun kalış — belediyede kayıt ve oturma kartı süreci (sponsor statüsüne göre).",
    },
  ],
};
