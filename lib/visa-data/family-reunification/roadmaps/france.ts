import type { CountryRoadmap } from "./types";
import { roadmapStorageKey } from "./storage";

export const FRANCE_SPOUSE_ROADMAP: CountryRoadmap = {
  countryCode: "fr",
  countryName: "Fransa",
  title: "Fransa evli eş birleşimi — yol haritası",
  subtitle:
    "Önce Fransa'daki eş başlar. Türkiye'deki eş ancak ondan sonra vizeye başvurur. Kutucukları işaretleyerek ilerleyin.",
  storageKey: roadmapStorageKey("fr"),
  assessmentHref: "/degerlendirme/uzun-donem/fransa/aile-birlesimi",
  steps: [
    {
      id: "fr-01-check",
      order: 1,
      icon: "check",
      actorLabel: "Fransa'daki eş — 1. adım",
      actor: "sponsor_abroad",
      headline: "Şartları kontrol et: 18 ay ikamet, gelir, konut",
      detail:
        "Regroupement için eşin Fransa'da en az 18 ay düzenli ikameti ve geçerli oturma belgesi olmalı. Gelir SMIC üzerinde, konut aile için yeterli. Emin değilseniz önce uygunluk testine girin.",
      visastepLink: {
        href: "/degerlendirme/uzun-donem/fransa/aile-birlesimi",
        label: "Uygunluk testi",
      },
    },
    {
      id: "fr-02-cerfa",
      order: 2,
      icon: "document",
      actorLabel: "Fransa'daki eş — 2. adım",
      actor: "sponsor_abroad",
      headline: "Cerfa 11436*05 formunu doldur",
      detail:
        "Aile birleşimi talebi bu form ile yapılır. Kimlik, evlilik, Türkiye'deki eşin bilgileri ve çocuklar (varsa) yazılır.",
      visastepLink: {
        href: "/basvuru/uzun-donem/fransa/partner",
        label: "VisaStep'te Cerfa hazırla",
      },
      officialLink: {
        href: "https://www.service-public.gouv.fr/particuliers/vosdroits/R1251",
        label: "Resmi Cerfa (Service Public)",
        external: true,
      },
    },
    {
      id: "fr-03-ofii",
      order: 3,
      icon: "post",
      actorLabel: "Fransa'daki eş — 3. adım",
      actor: "sponsor_abroad",
      headline: "Belgelerle birlikte OFII'ye gönder",
      detail:
        "Form + evraklar departmanınızdaki OFII bölge müdürlüğüne posta ile gider. Taahhütlü gönderim tavsiye edilir.",
      officialLink: {
        href: "https://www.ofii.fr/",
        label: "OFII",
        external: true,
      },
    },
    {
      id: "fr-04-wait",
      order: 4,
      icon: "wait",
      actorLabel: "Fransa'daki eş — 4. adım",
      actor: "sponsor_abroad",
      headline: "Bekle: dosya alındı veya valilik onayı",
      detail:
        "Belediye görüşü (~2 ay) ve valilik kararı (en fazla ~6 ay) sürebilir. Dosya alındı belgesi veya onay çıkınca Türkiye'deki eşe gönderin — vize için şart.",
    },
    {
      id: "fr-05-send-tr",
      order: 5,
      icon: "forward",
      actorLabel: "Fransa → Türkiye",
      actor: "sponsor_abroad",
      headline: "Belgeyi Türkiye'deki eşe ilet",
      detail:
        "OFII dosya alındı belgesi ve gerekli kopyalar eşe ulaşmalı. Olmadan France-Visas başvurusu tamamlanmaz.",
    },
    {
      id: "fr-06-fv-start",
      order: 6,
      icon: "web",
      actorLabel: "Türkiye'deki eş — 1. adım",
      actor: "applicant_tr",
      headline: "France-Visas: Long-stay (> 90 gün) seç",
      detail:
        "Turist (short-stay) değil — uzun süreli kalış. 1/6 adım: uyruk Türkiye, başvuru yeri Türkiye, vize tipi Long-stay.",
      officialLink: {
        href: "https://application-form.france-visas.gouv.fr/fv-fo-dde/step1.xhtml",
        label: "France-Visas formu (6 adım)",
        external: true,
      },
    },
    {
      id: "fr-07-fv-complete",
      order: 7,
      icon: "list",
      actorLabel: "Türkiye'deki eş — 2. adım",
      actor: "applicant_tr",
      headline: "6 adımı tamamla + belgeleri hazırla",
      detail:
        "Kişisel bilgiler, iletişim, seyahat, belge listesi. Evlilik (tercüme + apostil), pasaport, OFII belgesi, fotoğraf.",
      officialLink: {
        href: "https://france-visas.gouv.fr/web/france-visas/motif-familial",
        label: "France-Visas — aile motifi",
        external: true,
      },
    },
    {
      id: "fr-08-consulate",
      order: 8,
      icon: "consulate",
      actorLabel: "Türkiye'deki eş — 3. adım",
      actor: "applicant_tr",
      headline: "Konsolosluk randevusu + biyometri",
      detail: "France-Visas sonrası randevu, harç ödemesi ve evrak teslimi (VFS veya büyükelçilik).",
      officialLink: {
        href: "https://tr.ambafrance.org/",
        label: "Fransa Büyükelçiliği Türkiye",
        external: true,
      },
    },
    {
      id: "fr-09-arrival",
      order: 9,
      icon: "travel",
      actorLabel: "Fransa'ya giriş",
      actor: "after_arrival",
      headline: "Vize ile Fransa'ya gir",
      detail: "Uzun süreli vize (VLS-TS) pasaportta — sınırda kontrol.",
    },
    {
      id: "fr-10-vlsts",
      order: 10,
      icon: "validate",
      actorLabel: "Fransa'da — son adım",
      actor: "after_arrival",
      headline: "VLS-TS online doğrulama (3 ay içinde)",
      detail: "Girişten sonra 3 ay içinde administration-etrangers üzerinden doğrulama ve OFII kayıt süreci.",
      officialLink: {
        href: "https://administration-etrangers-en-france.interieur.gouv.fr/particuliers/#/sous-thematique/validation",
        label: "VLS-TS doğrulama",
        external: true,
      },
    },
  ],
};
