import type { SchengenOfficialFormCountry } from "./types";

/** Eski applyschengenvisa_en URL kaldırıldı (404). Doğrudan DG HOME belge deposu PDF. */
const EU_HARMONISED_PDF: SchengenOfficialFormCountry["offline"][number] = {
  label_tr: "AB — harmonize Schengen vize başvuru formu (PDF indir)",
  href: "https://home-affairs.ec.europa.eu/document/download/5fe79baa-2d46-4b65-84ec-ea2e9b5ab1d6_en?filename=Visa+Application+Form.pdf",
  proves_tr:
    "Avrupa Komisyonu DG HOME — 'Harmonised application form / Application for Schengen Visa' resmi PDF",
};

const EU_HARMONISED_INFO: SchengenOfficialFormCountry["offline"][number] = {
  label_tr: "AB — Schengen vizesi başvurusu (genel rehber)",
  href: "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy/applying-schengen-visa_en",
  proves_tr: "Avrupa Komisyonu — başvuru formu ve gerekli evraklar hakkında genel bilgi sayfası",
};

const EU_HARMONISED_OFFLINE = [EU_HARMONISED_PDF, EU_HARMONISED_INFO];

/** Macaristan, Portekiz, Slovenya — Türkiye'de tek yetkili operatör (AS Visa Solutions). */
const AS_VISA_HOME = "https://www.as-visa.com/";
const AS_VISA_APPOINTMENT = "https://www.as-visa.com/online-randevu.aspx#";
const AS_VISA_FORM_PDF = "https://www.as-visa.com/VisaType.aspx?ID=389";

const AS_VISA_FORM_LINK: SchengenOfficialFormCountry["offline"][number] = {
  label_tr: "AS Visa — Schengen başvuru formu (TR / EN / Macarca PDF)",
  href: AS_VISA_FORM_PDF,
  proves_tr:
    "AS Visa — Macaristan, Portekiz ve Slovenya için ortak harmonize form indirme (VisaType ID=389)",
};

function asVisaTr(
  countryPageHref: string,
  countryLabel: string,
): Pick<SchengenOfficialFormCountry, "online" | "offline" | "sources"> {
  const countryPage: SchengenOfficialFormCountry["online"][number] = {
    label_tr: `AS Visa — ${countryLabel} Schengen (evrak listesi / başvuru formu sekmesi)`,
    href: countryPageHref,
    proves_tr: "AS Visa — yetkili başvuru merkezi; seyahat türüne göre checklist",
  };
  const appointment: SchengenOfficialFormCountry["online"][number] = {
    label_tr: "AS Visa — online randevu",
    href: AS_VISA_APPOINTMENT,
    proves_tr: "AS Visa — resmi randevu alımı",
  };
  return {
    online: [countryPage, AS_VISA_FORM_LINK, appointment],
    offline: [AS_VISA_FORM_LINK, EU_HARMONISED_PDF],
    sources: [countryPage, AS_VISA_FORM_LINK, appointment, { label_tr: "AS Visa — ana sayfa", href: AS_VISA_HOME, proves_tr: "Üç ülke için tek yetkili operatör duyuruları" }],
  };
}

function vfsTr(
  id: string,
  label_tr: string,
  vfsHref: string,
  pathNote: string,
): Pick<SchengenOfficialFormCountry, "online" | "offline" | "sources" | "applicationCenter"> {
  const center: SchengenOfficialFormCountry["applicationCenter"] = {
    label_tr: `VFS Global — ${label_tr} (Türkiye)`,
    href: vfsHref,
    proves_tr: "VFS Global Türkiye — kısa süreli Schengen başvuru türleri ve süreç",
  };
  return {
    applicationCenter: center,
    online: [center],
    offline: EU_HARMONISED_OFFLINE,
    sources: [center, ...EU_HARMONISED_OFFLINE],
  };
}

/** Tek kaynak: tüm Schengen üye / başvuru ülkeleri (checklist sırası). */
export const SCHENGEN_OFFICIAL_FORM_COUNTRIES: SchengenOfficialFormCountry[] = [
  {
    id: "spain",
    label_tr: "İspanya",
    channel: "hybrid",
    verification: "verified",
    summary_tr:
      "BLS üzerinden online ön başvuru ve randevu yaygındır; imzalı form ve belgeler randevuda. Güncel adımlar BLS checklist'ten doğrulanmalı.",
    applicationCenter: {
      label_tr: "BLS International — İspanya (Türkiye)",
      href: "https://turkey.blsspainvisa.com/",
      proves_tr: "BLS — Türkiye'den İspanya Schengen vize başvuru operatörü",
    },
    online: [
      {
        label_tr: "BLS Spain — Türkiye başvuru portalı",
        href: "https://turkey.blsspainvisa.com/",
        proves_tr: "Resmi başvuru merkezi — online randevu ve başvuru süreci",
      },
    ],
    offline: [
      EU_HARMONISED_PDF,
      {
        label_tr: "İspanya Dışişleri — vize bilgisi (genel)",
        href: "https://www.exteriores.gob.es/",
        proves_tr: "İspanya resmi dışişleri portalı — vize ve konsolosluk bilgisi",
      },
    ],
    sources: [
      {
        label_tr: "BLS Spain — Türkiye",
        href: "https://turkey.blsspainvisa.com/",
        proves_tr: "Operatör sitesi — Türkiye'den başvuru adımları",
      },
      EU_HARMONISED_PDF,
    ],
    lastVerified: "2026-03",
  },
  {
    id: "germany",
    label_tr: "Almanya",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Almanya kısa süreli Schengen formu VIDEX üzerinden online doldurulur; çıktı alınıp imzalanır. Randevu iDATA üzerinden.",
    applicationCenter: {
      label_tr: "iDATA — Almanya (Türkiye)",
      href: "https://www.idata.com.tr/",
      proves_tr: "iDATA — Almanya vize başvuru merkezi Türkiye",
    },
    online: [
      {
        label_tr: "VIDEX — Almanya vize başvuru formu (online)",
        href: "https://videx.diplo.de/",
        proves_tr: "Alman Federal Dışişleri — resmi online Schengen/Vize formu (VIDEX)",
      },
      {
        label_tr: "iDATA — randevu ve başvuru",
        href: "https://www.idata.com.tr/",
        proves_tr: "Başvuru merkezi — VIDEX formu ile randevu süreci",
      },
    ],
    offline: [
      {
        label_tr: "Auswärtiges Amt — Schengen vize (bilgi)",
        href: "https://www.auswaertiges-amt.de/en/visa-service",
        proves_tr: "Almanya Dışişleri — vize türleri ve başvuru kuralları",
      },
    ],
    sources: [
      {
        label_tr: "VIDEX",
        href: "https://videx.diplo.de/",
        proves_tr: "Zorunlu online form portalı",
      },
      {
        label_tr: "iDATA Türkiye",
        href: "https://www.idata.com.tr/",
        proves_tr: "Türkiye başvuru merkezi",
      },
    ],
    lastVerified: "2026-03",
  },
  {
    id: "france",
    label_tr: "Fransa",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Fransa kısa süreli Schengen başvurusu France-Visas üzerinden online oluşturulur; biyometri ve belgeler VFS Global aşamasında teslim edilir.",
    applicationCenter: {
      label_tr: "France-Visas / VFS Global (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/fr/fra/",
      proves_tr: "Fransa Türkiye başvuru merkezi ve randevu akışı",
    },
    online: [
      {
        label_tr: "France-Visas — resmi online başvuru",
        href: "https://france-visas.gouv.fr/",
        proves_tr: "Fransa İçişleri — kısa süreli vize ön başvurusu zorunlu online süreç",
      },
      {
        label_tr: "VFS Global — Fransa Türkiye",
        href: "https://visa.vfsglobal.com/tur/fr/fra/",
        proves_tr: "Türkiye'deki Fransa başvuru merkezi ve randevu süreci",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "France-Visas",
        href: "https://france-visas.gouv.fr/",
        proves_tr: "Birincil resmi portal",
      },
    ],
    lastVerified: "2026-03",
    notes_tr: "France-Visas formundan sonra randevu ve dosya teslim akışı VFS Global üzerinden kontrol edilir.",
  },
  {
    id: "italy",
    label_tr: "İtalya",
    channel: "hybrid",
    verification: "verified",
    summary_tr:
      "İtalya Schengen başvuruları iDATA üzerinden; form çoğu başvuruda online/merkez checklist'e göre. iDATA evrak listesini kontrol edin.",
    applicationCenter: {
      label_tr: "iDATA — İtalya (Türkiye)",
      href: "https://www.idata.com.tr/",
      proves_tr: "iDATA — İtalya vize başvuru merkezi Türkiye",
    },
    online: [
      {
        label_tr: "iDATA — İtalya Schengen başvuru",
        href: "https://www.idata.com.tr/",
        proves_tr: "Resmi operatör — form ve belge listesi",
      },
      {
        label_tr: "VFS — İtalya (Türkiye) alternatif bilgi",
        href: "https://visa.vfsglobal.com/tur/tr/ita",
        proves_tr: "VFS Global — İtalya vize türleri (Türkiye)",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "iDATA Türkiye",
        href: "https://www.idata.com.tr/",
        proves_tr: "Türkiye başvuru merkezi",
      },
      EU_HARMONISED_PDF,
    ],
    lastVerified: "2026-03",
  },
  {
    id: "greece",
    label_tr: "Yunanistan",
    channel: "hybrid",
    verification: "verified",
    summary_tr:
      "Yunanistan başvuruları Kosmos Vize üzerinden; online randevu ve checklist. Form gereksinimi Kosmos'un güncel listesinden doğrulanmalı.",
    applicationCenter: {
      label_tr: "Kosmos Vize — Yunanistan (Türkiye)",
      href: "https://kosmosvize.com.tr/",
      proves_tr: "Kosmos — Yunanistan Schengen başvuru operatörü Türkiye",
    },
    online: [
      {
        label_tr: "Kosmos Vize — başvuru ve ücretler",
        href: "https://kosmosvize.com.tr/tr-tr/ucretler",
        proves_tr: "Operatör — Schengen turist başvuru bilgisi",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "Kosmos Vize",
        href: "https://kosmosvize.com.tr/",
        proves_tr: "Resmi başvuru merkezi Türkiye",
      },
      EU_HARMONISED_PDF,
    ],
    lastVerified: "2026-03",
  },
  {
    id: "netherlands",
    label_tr: "Hollanda",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Schengen formu consular.mfaservices.nl üzerinden online doldurulur (benzersiz kod); çıktı imzalanır. Randevu VFS Global Türkiye; adımlar Netherlands Worldwide'de.",
    applicationCenter: {
      label_tr: "VFS Global — Hollanda (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/en/nld",
      proves_tr: "VFS Global — Türkiye'den Hollanda Schengen başvuru ve randevu",
    },
    online: [
      {
        label_tr: "Consular Services — online Schengen başvuru formu",
        href: "https://consular.mfaservices.nl/",
        proves_tr:
          "Hollanda Dışişleri konsolosluk portalı — online form (benzersiz kod); yazdırıp imzalanır",
      },
      {
        label_tr: "Netherlands Worldwide — Türkiye'den Schengen vizesi",
        href: "https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-turkiye",
        proves_tr: "Hollanda resmi — Türkiye başvuru adımları, checklist ve VFS randevusu",
      },
      {
        label_tr: "VFS Global — Hollanda (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/en/nld",
        proves_tr: "Resmi başvuru merkezi — randevu ve evrak teslimi",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "Consular Services (MFA)",
        href: "https://consular.mfaservices.nl/",
        proves_tr: "Zorunlu online başvuru formu portalı",
      },
      {
        label_tr: "Netherlands Worldwide — başvuru formu",
        href: "https://www.netherlandsworldwide.nl/visa-the-netherlands/visa-application-form",
        proves_tr: "Formun yalnızca online portalda doldurulması gerektiğini açıklar",
      },
      {
        label_tr: "Konsolosluk harçları — Türkiye",
        href: "https://www.netherlandsworldwide.nl/consular-fees/turkiye",
        proves_tr: "Hollanda — Türkiye Schengen vize harç tablosu",
      },
    ],
    notes_tr:
      "AB harmonize PDF referans içindir; Hollanda işleme alırken MFA portalından alınan benzersiz kodlu formu ister.",
    lastVerified: "2026-05",
  },
  {
    id: "belgium",
    label_tr: "Belçika",
    channel: "hybrid",
    verification: "verified",
    summary_tr:
      "Belçika Schengen başvuruları Visa On Web (VOW) online formu ve VFS Global üzerinden; PDF/online kombinasyonu VOW'da belirtilir.",
    applicationCenter: {
      label_tr: "VFS Global — Belçika (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/tr/bel",
      proves_tr: "VFS — Belçika vize başvuru merkezi",
    },
    online: [
      {
        label_tr: "Visa On Web (VOW) — Belçika",
        href: "https://visaonweb.diplomatie.be/",
        proves_tr: "Belçika Dışişleri — resmi online vize başvuru formu",
      },
      {
        label_tr: "VFS — Belçika Schengen türleri",
        href: "https://visa.vfsglobal.com/tur/tr/bel/visa-type",
        proves_tr: "VFS — Türkiye'den Belçika vize türleri",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "Visa On Web",
        href: "https://visaonweb.diplomatie.be/",
        proves_tr: "Resmi online form portalı",
      },
      {
        label_tr: "VFS Belçika",
        href: "https://visa.vfsglobal.com/tur/tr/bel",
        proves_tr: "Başvuru merkezi",
      },
    ],
    lastVerified: "2026-03",
  },
  {
    id: "austria",
    label_tr: "Avusturya",
    channel: "hybrid",
    verification: "verified",
    summary_tr:
      "Türkiye'den Schengen (C) vizesi yalnızca VFS Global üzerinden; form BMEIA PDF'si doldurulup imzalanır. migration.gv.at oturum izinleri içindir (kısa süreli vize sayfası kaldırıldı).",
    applicationCenter: {
      label_tr: "VFS Global — Avusturya (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/tr/aut/visa-type",
      proves_tr: "VFS Global — Türkiye'den Avusturya Schengen başvuru ve randevu",
    },
    online: [
      {
        label_tr: "BMEIA — Türkiye'den vize nasıl başvurulur",
        href: "https://www.bmeia.gv.at/tr/avusturya-baskonsoloslugu-istanbul/avusturyaya-seyahat/avusturyaya-giris-ve-oturum/nasil-basvurabilirim",
        proves_tr:
          "Avusturya Dışişleri Başkonsolosluğu İstanbul — VFS zorunluluğu, harçlar ve başvuru formları",
      },
      {
        label_tr: "VFS Global — Avusturya (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/tr/aut/visa-type",
        proves_tr: "Resmi başvuru merkezi — randevu ve evrak teslimi",
      },
    ],
    offline: [
      {
        label_tr: "BMEIA — Schengen vizesi (C) başvuru formu (PDF)",
        href: "https://www.bmeia.gv.at/fileadmin/user_upload/Allgemein/Formulare/Antragsformular_Visum_C_NEU.pdf",
        proves_tr: "Avusturya Dışişleri — resmi Schengen (C) vize başvuru formu",
      },
      ...EU_HARMONISED_OFFLINE,
    ],
    sources: [
      {
        label_tr: "BMEIA İstanbul — nasıl başvurulur",
        href: "https://www.bmeia.gv.at/tr/avusturya-baskonsoloslugu-istanbul/avusturyaya-seyahat/avusturyaya-giris-ve-oturum/nasil-basvurabilirim",
        proves_tr: "Birincil resmi süreç sayfası (Türkiye ikameti)",
      },
      {
        label_tr: "Schengen C vize formu (PDF)",
        href: "https://www.bmeia.gv.at/fileadmin/user_upload/Allgemein/Formulare/Antragsformular_Visum_C_NEU.pdf",
        proves_tr: "Resmi başvuru formu indirme",
      },
      {
        label_tr: "VFS Global — Avusturya",
        href: "https://visa.vfsglobal.com/tur/tr/aut/visa-type",
        proves_tr: "Başvuru merkezi",
      },
    ],
    notes_tr:
      "migration.gv.at/en/.../visa/ artık erişilemiyor; 6 aydan uzun oturum için migration.gv.at/de/service/ kullanılır.",
    lastVerified: "2026-05",
  },
  {
    id: "switzerland",
    label_tr: "İsviçre",
    channel: "hybrid",
    verification: "partial",
    summary_tr:
      "İsviçre Schengen vizesi VFS/EDA kanalları üzerinden; form gereksinimi başvuru türüne göre. İsviçre AB üyesi değildir; Schengen vize kuralları ayrı.",
    ...vfsTr("switzerland", "İsviçre", "https://visa.vfsglobal.com/tur/tr/che", "schengen"),
    online: [
      {
        label_tr: "VFS — İsviçre (Türkiye)",
        href: "https://visa.vfsglobal.com/one-pager/switzerland/turkey/turkish/",
        proves_tr: "VFS — İsviçre vize başvuru özeti Türkiye",
      },
      {
        label_tr: "EDA — İsviçre Dışişleri vize",
        href: "https://www.eda.admin.ch/eda/en/home/entry-residence/visa.html",
        proves_tr: "İsviçre federal — vize ve giriş kuralları",
      },
    ],
    lastVerified: "2026-03",
    notes_tr: "İsviçre Schengen üyesi; AB harmonize formu her zaman geçerli olmayabilir.",
  },
  {
    id: "poland",
    label_tr: "Polonya",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Polonya Schengen (C tipi) başvuru formu secure.e-konsulat.gov.pl üzerinde online doldurulur; yazdırılıp imzalanır ve VFS Global Türkiye'de randevuyla şahsen teslim edilir.",
    applicationCenter: {
      label_tr: "VFS Global — Polonya (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/tr/pol/visa-type",
      proves_tr: "VFS Global — randevu, biyometri ve belge teslimi; e-Konsulat formu ile birlikte",
    },
    online: [
      {
        label_tr: "e-Konsulat — online vize başvuru portalı",
        href: "https://secure.e-konsulat.gov.pl/",
        proves_tr:
          "Polonya resmi — Schengen vize formu online; yazdırılıp imzalanarak VFS'te ibraz edilir",
      },
      {
        label_tr: "e-Konsulat — genel giriş",
        href: "https://www.e-konsulat.gov.pl/",
        proves_tr: "Polonya konsolosluk hizmetleri ana portalı",
      },
      {
        label_tr: "Polonya Türkiye — C tipi Schengen vize (resmi rehber)",
        href: "https://www.gov.pl/web/turkiye/schengen-vizesi-c-tipi-vize-basvurusunda-bulunmak-istiyorum-1",
        proves_tr: "gov.pl — Türkiye'den başvuru adımları ve evrak listesi",
      },
      {
        label_tr: "VFS Global — Polonya (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/tr/pol/visa-type",
        proves_tr: "Başvuru merkezi — randevu ve teslim",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "e-Konsulat (secure)",
        href: "https://secure.e-konsulat.gov.pl/",
        proves_tr: "Birincil online form portalı",
      },
      {
        label_tr: "gov.pl — Türkiye Schengen C tipi",
        href: "https://www.gov.pl/web/turkiye/schengen-vizesi-c-tipi-vize-basvurusunda-bulunmak-istiyorum-1",
        proves_tr: "Resmi büyükelçilik/başkonsolosluk rehberi",
      },
      {
        label_tr: "VFS one-pager — Polonya / Türkiye",
        href: "https://visa.vfsglobal.com/one-pager/poland/turkey/turkish/",
        proves_tr: "VFS — ücretler ve başvuru merkezleri",
      },
    ],
    notes_tr:
      "Form yalnızca e-Konsulat'ta online doldurulur; AB PDF yedek referans olabilir. Randevu ve biyometri VFS'te; ikamet bölgesine göre yetkili merkez gov.pl'de doğrulanmalı.",
    lastVerified: "2026-05",
  },
  {
    id: "czechia",
    label_tr: "Çekya",
    channel: "hybrid",
    verification: "partial",
    summary_tr: "Çekya kısa süreli Schengen VFS Global; form ve belgeler operatör checklist'inde.",
    ...vfsTr("czechia", "Çekya", "https://visa.vfsglobal.com/tur/tr/cze/visa-type", "turizm"),
    lastVerified: "2026-03",
  },
  {
    id: "hungary",
    label_tr: "Macaristan",
    channel: "offline_ok",
    verification: "verified",
    summary_tr:
      "Macaristan Schengen formu AS Visa'dan indirilir (TR/EN/HU PDF); turizm sayfasında evrak listesi. Randevu online; başvuru İstanbul/Ankara merkezlerinde.",
    applicationCenter: {
      label_tr: "AS Visa — Macaristan (Türkiye)",
      href: "https://www.as-visa.com/VisaType.aspx?ID=22",
      proves_tr: "AS Visa — Macaristan turistik Schengen vize türü ve başvuru formu sekmesi",
    },
    ...asVisaTr("https://www.as-visa.com/VisaType.aspx?ID=22", "Macaristan"),
    lastVerified: "2026-05",
  },
  {
    id: "portugal",
    label_tr: "Portekiz",
    channel: "offline_ok",
    verification: "verified",
    summary_tr:
      "Portekiz Schengen formu AS Visa ortak form sayfasından (ID=389); turizm checklist VisaType ID=68. C tipi başvurular yalnızca İstanbul ofisinden.",
    applicationCenter: {
      label_tr: "AS Visa — Portekiz (Türkiye)",
      href: "https://www.as-visa.com/VisaType.aspx?ID=68",
      proves_tr: "AS Visa — Portekiz turistik Schengen vize türü ve evrak listesi",
    },
    ...asVisaTr("https://www.as-visa.com/VisaType.aspx?ID=68", "Portekiz"),
    notes_tr: "C tipi kısa süreli Portekiz başvuruları yalnızca AS Visa İstanbul ofisinden kabul edilir.",
    lastVerified: "2026-05",
  },
  {
    id: "croatia",
    label_tr: "Hırvatistan",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Hırvatistan Schengen formu CroVisa (mvep.hr) üzerinden online doldurulur; çıktı imzalanıp VFS Global Türkiye'ye teslim edilir. Ankara/Gaziantep için zorunlu, diğer merkezlerde de önerilir.",
    applicationCenter: {
      label_tr: "VFS Global — Hırvatistan (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/en/hrv/",
      proves_tr: "VFS Global — Türkiye'den Hırvatistan vize başvuru ve randevu",
    },
    online: [
      {
        label_tr: "CroVisa — online vize başvuru formu (Türkçe)",
        href: "https://crovisa.mvep.hr/?lang=tr",
        proves_tr:
          "Hırvatistan Dışişleri — resmi online Schengen vize formu; seri no/PIN ile kayıt ve yazdırma",
      },
      {
        label_tr: "VFS Global — Hırvatistan (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/en/hrv/",
        proves_tr: "Başvuru merkezi — form çıktısı ve belgelerle şahsen teslim",
      },
      {
        label_tr: "MVEP — Hırvatistan Schengen vizesi (resmi süreç)",
        href: "https://mvep.gov.hr/consular-information-259678/visas-264601/issuance-procedure-264602/applying-for-a-schengen-visa-for-croatia-264603/264603",
        proves_tr: "Hırvatistan Dışişleri — CroVisa + VFS başvuru prosedürü",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "CroVisa (Türkçe)",
        href: "https://crovisa.mvep.hr/?lang=tr",
        proves_tr: "Birincil online form portalı",
      },
      {
        label_tr: "VFS one-pager — Hırvatistan / Türkiye",
        href: "https://visa.vfsglobal.com/one-pager/croatia/turkey/english/",
        proves_tr: "VFS — CroVisa zorunluluğu ve Türkiye merkezleri",
      },
      EU_HARMONISED_PDF,
    ],
    notes_tr:
      "Sadece CroVisa doldurmak başvuruyu tamamlamaz; VFS randevusunda imzalı form ve belgeler şahsen verilir.",
    lastVerified: "2026-05",
  },
  {
    id: "sweden",
    label_tr: "İsveç",
    channel: "offline_ok",
    verification: "verified",
    summary_tr:
      "İsveç Schengen formu (VAF) VFS one-pager'dan PDF indirilir; bilgisayarda doldurulup yazdırılır. Turizm başvurusu VFS Global Türkiye randevusu ile teslim edilir.",
    applicationCenter: {
      label_tr: "VFS Global — İsveç (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/tr/swe/visa-type/#turizm",
      proves_tr: "VFS Global — İsveç turistik Schengen vize türü ve başvuru süreci",
    },
    online: [
      {
        label_tr: "VFS — İsveç turizm (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/tr/swe/visa-type/#turizm",
        proves_tr: "VFS — vize türü seçimi ve randevu yönlendirmesi",
      },
      {
        label_tr: "VFS one-pager — İsveç / Türkiye (formlar ve evrak)",
        href: "https://www.vfsglobal.com/one-pager/sweden/turkey/turkish/",
        proves_tr: "VFS — Türkiye başvuru rehberi; indirilebilir başvuru formları (TR/EN/SV)",
      },
    ],
    offline: [
      {
        label_tr: "İsveç Schengen başvuru formu (VAF) — Türkçe PDF",
        href: "https://www.vfsglobal.com/one-pager/sweden/turkey/turkish/pdf/latest-sweden-vaf-july-2024.pdf",
        proves_tr: "VFS Global — düzenlenebilir Schengen vize başvuru formu (Türkçe)",
      },
      {
        label_tr: "İsveç Schengen başvuru formu (VAF) — İngilizce PDF",
        href: "https://www.vfsglobal.com/one-pager/sweden/turkey/english/pdf/latest-sweden-vaf-july-2024.pdf",
        proves_tr: "VFS Global — düzenlenebilir Schengen vize başvuru formu (İngilizce)",
      },
      EU_HARMONISED_PDF,
    ],
    sources: [
      {
        label_tr: "VFS — turizm vize türü",
        href: "https://visa.vfsglobal.com/tur/tr/swe/visa-type/#turizm",
        proves_tr: "Birincil başvuru portalı (Türkiye)",
      },
      {
        label_tr: "VFS one-pager TR",
        href: "https://www.vfsglobal.com/one-pager/sweden/turkey/turkish/",
        proves_tr: "Form indirme ve evrak listesi",
      },
      {
        label_tr: "VAF PDF (TR)",
        href: "https://www.vfsglobal.com/one-pager/sweden/turkey/turkish/pdf/latest-sweden-vaf-july-2024.pdf",
        proves_tr: "Resmi indirilebilir başvuru formu",
      },
    ],
    notes_tr:
      "Form online doldurulmaz; PDF bilgisayarda doldurulup yazdırılır ve randevuda imzalanır. VFS merkezinde form doldurma ek hizmeti de sunulabilir.",
    lastVerified: "2026-05",
  },
  {
    id: "norway",
    label_tr: "Norveç",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Norveç ziyaretçi vizesi önce UDI portalında online kayıt ve harç ödemesi; Schengen.pdf çıktısı alınır. Ardından VFS Global Türkiye'de evrak ve parmak izi teslimi.",
    applicationCenter: {
      label_tr: "VFS Global — Norveç (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/tr/nor/visa-type/#turistik",
      proves_tr: "VFS Global — online UDI kaydı sonrası evrak teslimi ve randevu",
    },
    online: [
      {
        label_tr: "UDI — Göç İdaresi (ana portal)",
        href: "https://www.udi.no/en/",
        proves_tr: "Norveç resmi göç kurumu — vize ve oturum başvuru girişi",
      },
      {
        label_tr: "UDI — ziyaretçi vizesi (Türkiye ikameti)",
        href: "https://www.udi.no/en/want-to-apply/visit-and-holiday/visitors-visa-to-norway/?c=tur",
        proves_tr: "UDI — Türkiye'den 90 güne kadar ziyaretçi (Schengen) vizesi; online başvuru ve checklist",
      },
      {
        label_tr: "UDI — ziyaretçi vizesi SSS (online + VFS süreci)",
        href: "https://www.udi.no/en/answer-pages/frequently-asked-questions-about-visitor-visa/",
        proves_tr: "UDI — elektronik form, harç, Schengen.pdf ve VFS randevu adımları",
      },
      {
        label_tr: "VFS Global — Norveç turizm (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/tr/nor/visa-type/#turistik",
        proves_tr: "Başvuru merkezi — UDI kaydı sonrası şahsen evrak teslimi",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "Norveç Büyükelçiliği — ziyaretçi vizesi (Türkiye)",
        href: "https://www.norway.no/en/turkiye/services-info/visitors-visa-res-permit/visitors-visa/",
        proves_tr: "Resmi temsilcilik — Türkiye'den başvuru adımları özeti",
      },
      {
        label_tr: "UDI ziyaretçi vizesi (TR)",
        href: "https://www.udi.no/en/want-to-apply/visit-and-holiday/visitors-visa-to-norway/?c=tur",
        proves_tr: "Birincil online başvuru portalı",
      },
      {
        label_tr: "VFS Global — Norveç",
        href: "https://visa.vfsglobal.com/tur/tr/nor/visa-type/#turistik",
        proves_tr: "Fiziksel teslim noktası",
      },
    ],
    notes_tr:
      "Norveç AB üyesi değil; Schengen geçerli. UDI'de online kayıt zorunlu; yazdırılan Schengen.pdf imzalanıp VFS'e götürülür.",
    lastVerified: "2026-05",
  },
  {
    id: "denmark",
    label_tr: "Danimarka",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Danimarka Schengen başvurusu ApplyVisa (um.dk) üzerinden online doldurulur ve harç ödenir; kapak mektubu yazdırılıp VFS Global Türkiye'de evrak teslim edilir.",
    applicationCenter: {
      label_tr: "VFS Global — Danimarka (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/tr/dnk/visa-type/#turist",
      proves_tr: "VFS Global — ApplyVisa sonrası pasaport, belgeler ve biyometri teslimi",
    },
    online: [
      {
        label_tr: "ApplyVisa — Danimarka Dışişleri online vize portalı",
        href: "https://applyvisa.um.dk/NVP.App/frontpage",
        proves_tr:
          "Danimarka Dışişleri Bakanlığı — Schengen vize başvuru formu ve online ödeme (zorunlu)",
      },
      {
        label_tr: "ApplyVisa — başvuru rehberi",
        href: "https://applyvisa.um.dk/",
        proves_tr: "Resmi portal ana sayfa — kimler başvurabilir ve süreç",
      },
      {
        label_tr: "VFS Global — Danimarka turizm (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/tr/dnk/visa-type/#turist",
        proves_tr: "Başvuru merkezi — online başvuru sonrası randevu ve teslim",
      },
      {
        label_tr: "Danimarka Büyükelçiliği — Türkiye'den vize nasıl başvurulur",
        href: "https://tyrkiet.um.dk/en/travel-and-residence/how-to-apply-for-a-visa",
        proves_tr: "Resmi temsilcilik — Türkiye ikameti, VFS merkezleri ve uyarılar",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "ApplyVisa portal",
        href: "https://applyvisa.um.dk/NVP.App/frontpage",
        proves_tr: "Birincil online form ve ödeme",
      },
      {
        label_tr: "VFS one-pager — Danimarka / Türkiye",
        href: "https://visa.vfsglobal.com/one-pager/denmark/Turkey/english/",
        proves_tr: "VFS — ApplyVisa zorunluluğu ve Türkiye başvuru merkezleri",
      },
      {
        label_tr: "Büyükelçilik — nasıl başvurulur",
        href: "https://tyrkiet.um.dk/en/travel-and-residence/how-to-apply-for-a-visa",
        proves_tr: "Türkiye'den başvuru koşulları",
      },
    ],
    notes_tr:
      "ApplyVisa'da form tamamlanınca kapak mektubu (cover letter) yazdırılıp imzalanır; ödeme makbuzu VFS'te ibraz edilir. Ankara elçiliği Danimarka, İzlanda vb. için işlem yapabilir.",
    lastVerified: "2026-05",
  },
  {
    id: "finland",
    label_tr: "Finlandiya",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Finlandiya Schengen formu finlandvisa.fi portalında online doldurulur; yazdırılıp imzalanır ve 120 gün içinde VFS Global Türkiye'ye teslim edilir. E-posta ile başvuru kabul edilmez.",
    applicationCenter: {
      label_tr: "VFS Global — Finlandiya (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/tr/fin/visa-type/#schengen",
      proves_tr: "VFS Global — imzalı form ve belgelerin şahsen teslimi; biyometri",
    },
    online: [
      {
        label_tr: "finlandvisa.fi — online vize başvuru portalı",
        href: "https://finlandvisa.fi/",
        proves_tr: "Finlandiya Dışişleri — resmi Schengen vize formu ve checklist",
      },
      {
        label_tr: "finlandvisa.fi — evrak checklist (giriş yapmadan)",
        href: "https://finlandvisa.fi/checklist",
        proves_tr: "Seyahat amacına göre gerekli belge listesi",
      },
      {
        label_tr: "Dışişleri — Finlandiya'ya ziyaret vizesi",
        href: "https://um.fi/visa-to-visit-finland",
        proves_tr: "Resmi bakanlık sayfası — finlandvisa.fi kullanımı ve genel kurallar",
      },
      {
        label_tr: "VFS Global — Finlandiya (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/tr/fin/visa-type/#schengen",
        proves_tr: "Başvuru merkezi — online form sonrası randevu ve teslim",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "finlandvisa.fi",
        href: "https://finlandvisa.fi/",
        proves_tr: "Birincil online başvuru portalı",
      },
      {
        label_tr: "finlandvisa.fi — rehber",
        href: "https://finlandvisa.fi/guide",
        proves_tr: "Yazdırma, imza ve VFS teslim süreci",
      },
      {
        label_tr: "VFS one-pager — Finlandiya / Türkiye",
        href: "https://visa.vfsglobal.com/one-pager/Finland/turkey/English/",
        proves_tr: "VFS — Türkiye merkezleri ve harçlar",
      },
    ],
    notes_tr:
      "Sadece elektronik gönderim işleme alınmaz; imzalı çıktı + belgeler VFS'te şahsen verilir. Form 120 gün içinde teslim edilmeli.",
    lastVerified: "2026-05",
  },
  {
    id: "slovakia",
    label_tr: "Slovakya",
    channel: "hybrid",
    verification: "partial",
    summary_tr: "Slovakya Schengen BLS International Türkiye; form gereksinimi BLS checklist'te.",
    applicationCenter: {
      label_tr: "BLS — Slovakya (Türkiye)",
      href: "https://blsslovakiavisa.com/turkey/istanbul/schengen_tourism.php",
      proves_tr: "BLS — Slovakya Schengen turizm başvurusu",
    },
    online: [
      {
        label_tr: "BLS Slovakya — Schengen turizm",
        href: "https://blsslovakiavisa.com/turkey/istanbul/schengen_tourism.php",
        proves_tr: "BLS operatör — başvuru türü ve süreç",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "BLS Slovakya",
        href: "https://blsslovakiavisa.com/turkey/istanbul/schengen_tourism.php",
        proves_tr: "Resmi operatör",
      },
      EU_HARMONISED_PDF,
    ],
    lastVerified: "2026-03",
  },
  {
    id: "slovenia",
    label_tr: "Slovenya",
    channel: "offline_ok",
    verification: "verified",
    summary_tr:
      "Slovenya Schengen formu AS Visa ortak PDF sayfasından; turizm ve evrak listesi VisaType ID=95. Macaristan konsolosluğu temsilciliği üzerinden işlenir.",
    applicationCenter: {
      label_tr: "AS Visa — Slovenya (Türkiye)",
      href: "https://www.as-visa.com/VisaType.aspx?ID=95",
      proves_tr: "AS Visa — Slovenya turistik Schengen vize türü",
    },
    ...asVisaTr("https://www.as-visa.com/VisaType.aspx?ID=95", "Slovenya"),
    lastVerified: "2026-05",
  },
  {
    id: "estonia",
    label_tr: "Estonya",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Estonya Schengen (C) vizesi eelviisataotlus.vm.ee üzerinden online doldurulur; çıktı alınıp VFS Global Türkiye'de (13 merkez) şahsen teslim edilir.",
    applicationCenter: {
      label_tr: "VFS Global — Estonya (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/en/est/visa-type#tourist",
      proves_tr: "VFS Global — Estonya Schengen başvuru merkezleri (Türkiye geneli)",
    },
    online: [
      {
        label_tr: "eelviisataotlus.vm.ee — online vize başvuru portalı",
        href: "https://eelviisataotlus.vm.ee/",
        proves_tr: "Estonya Dışişleri — Schengen (C) ve uzun süreli (D) vize formları (ET/EN/RU)",
      },
      {
        label_tr: "Schengen vizesi (C) — İngilizce form",
        href: "https://eelviisataotlus.vm.ee/c/eng/page/1/13acviv41tkrqy8qjyl7n86dwwgeuututt5mduxd98q74wocjyq07w0h7u3nday5ozuysd827msbyjqwddzwlg01pove5820ymt9",
        proves_tr: "Resmi online Schengen (C-viisa) başvuru formu — İngilizce",
      },
      {
        label_tr: "Dışişleri — Schengen vizesi başvurusu",
        href: "https://www.vm.ee/en/consular-visa-and-travel-information/visa-information/application-schengen-visa",
        proves_tr: "Estonya Bakanlığı — başvuru kuralları; Türkiye'de VFS ile işbirliği",
      },
      {
        label_tr: "VFS Global — Estonya turizm (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/en/est/visa-type#tourist",
        proves_tr: "Başvuru merkezi — online form sonrası randevu ve evrak teslimi",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "eelviisataotlus.vm.ee",
        href: "https://eelviisataotlus.vm.ee/",
        proves_tr: "Birincil online form portalı",
      },
      {
        label_tr: "Estonya Büyükelçiliği Ankara — Türkiye'de başvuru",
        href: "https://ankara.mfa.ee/where-in-turkey-it-is-possible-to-lodge-an-application-for-schengen-visa-to-estonia/",
        proves_tr: "Türkiye'de 13 VFS merkezi; ek hizmet ücreti bilgisi",
      },
      {
        label_tr: "VFS one-pager — Estonya / Türkiye",
        href: "https://visa.vfsglobal.com/one-pager/estonia/turkey/english/",
        proves_tr: "VFS — form linki eelviisataotlus.vm.ee'ye yönlendirir",
      },
    ],
    notes_tr:
      "Portalda form tamamlandıktan sonra yazdırılıp imzalanmalı; VFS randevusu ile şahsen teslim. Türkiye evrak listesi vm.ee'de PDF olarak da yayınlanır.",
    lastVerified: "2026-05",
  },
  {
    id: "latvia",
    label_tr: "Letonya",
    channel: "hybrid",
    verification: "partial",
    summary_tr: "Letonya Schengen VFS; güncel form VFS checklist'te.",
    ...vfsTr("latvia", "Letonya", "https://visa.vfsglobal.com/tur/tr/lva/visa-type", "turistik"),
    lastVerified: "2026-03",
  },
  {
    id: "lithuania",
    label_tr: "Litvanya",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Litvanya Schengen formu MIGRIS (migracija.lt) üzerinden online doldurulur; randevu da MIGRIS'ten. Eski EPM portalı kapalı. Evrak VFS Global Türkiye'de teslim edilir.",
    applicationCenter: {
      label_tr: "VFS Global — Litvanya (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/en/ltu/visa-type/#tourism/otherprivatevisits",
      proves_tr: "VFS Global — MIGRIS kaydı sonrası evrak ve biyometri teslimi",
    },
    online: [
      {
        label_tr: "MIGRIS (EMigris) — online vize başvuru portalı",
        href: "https://www.migracija.lt/home",
        proves_tr: "Litvanya Göç Bilgi Sistemi — Schengen vize formu ve randevu (Ekim 2025'ten itibaren zorunlu)",
      },
      {
        label_tr: "MIGRIS — portal (İngilizce)",
        href: "https://www.migracija.lt/home?lang=en",
        proves_tr: "Resmi portal — uyruk seçimi, doğru form ve hesap oluşturma",
      },
      {
        label_tr: "MIGRIS — portal (Rusça arayüz)",
        href: "https://www.migracija.lt/home?lang=ru",
        proves_tr: "Aynı sistem — Rusça dil seçeneği",
      },
      {
        label_tr: "VFS Global — Litvanya (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/en/ltu/visa-type/#tourism/otherprivatevisits",
        proves_tr: "Başvuru merkezi — form çıktısı/referans no ile şahsen teslim",
      },
      {
        label_tr: "Litvanya Büyükelçiliği — Türkiye",
        href: "https://tr.mfa.lt/tr/",
        proves_tr: "Resmi temsilcilik — vize bilgisi ve konsolosluk iletişim",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "migracija.lt (MIGRIS)",
        href: "https://www.migracija.lt/home",
        proves_tr: "Birincil online form ve randevu sistemi",
      },
      {
        label_tr: "VFS one-pager — Litvanya / Türkiye",
        href: "https://www.vfsglobal.com/lithuania/turkey/english/",
        proves_tr: "VFS — Türkiye başvuru merkezleri ve evrak listesi",
      },
      {
        label_tr: "Eski EPM portalı (kapalı)",
        href: "https://visa.vrm.lt/epm/",
        proves_tr: "1 Ekim 2025'ten itibaren kapatıldı — yalnızca migracija.lt kullanın",
      },
    ],
    notes_tr:
      "Randevu artık VFS sitesinden değil MIGRIS üzerinden alınır. Form Latin harfleriyle doldurulmalı; yazdırılmış form veya referans numarası VFS'e götürülür.",
    lastVerified: "2026-05",
  },
  {
    id: "iceland",
    label_tr: "İzlanda",
    channel: "online_required",
    verification: "verified",
    summary_tr:
      "Türkiye'den İzlanda Schengen vizesi Danimarka temsilciliği üzerinden: ApplyVisa (um.dk) ile online form; ana destinasyon İzlanda seçilir. Evrak VFS Global (Danimarka) Türkiye'de teslim edilir.",
    applicationCenter: {
      label_tr: "VFS Global — Danimarka temsilciliği / İzlanda (Türkiye)",
      href: "https://visa.vfsglobal.com/tur/tr/dnk/visa-type",
      proves_tr:
        "VFS — Türkiye'de Danimarka'nın temsil ettiği ülkeler (İzlanda, Grönland, Faroe); ApplyVisa sonrası teslim",
    },
    online: [
      {
        label_tr: "ApplyVisa — online vize portalı (İzlanda, TR'den)",
        href: "https://applyvisa.um.dk/NVP.App/frontpage",
        proves_tr:
          "Danimarka Dışişleri — Türkiye'de İzlanda vizesini temsil eder; ana destinasyon İzlanda olarak başvuru",
      },
      {
        label_tr: "Danimarka Büyükelçiliği — İzlanda vizesi (Türkiye)",
        href: "https://tyrkiet.um.dk/en/travel-and-residence/practical-information/visa/",
        proves_tr: "Resmi — İzlanda, Grönland ve Faroe vize başvuruları Ankara elçiliği / VFS süreci",
      },
      {
        label_tr: "İzlanda Dışişleri — vize (genel + temsil anlaşmaları)",
        href: "https://www.mfa.is/topics/foreign-affairs/visa-to-iceland/",
        proves_tr: "İzlanda resmi — temsilcilik anlaşmaları; Türkiye'de Danimarka üzerinden başvuru",
      },
      {
        label_tr: "VFS — Danimarka / temsil edilen ülkeler (Türkiye)",
        href: "https://visa.vfsglobal.com/tur/tr/dnk/visa-type",
        proves_tr: "Başvuru merkezi — kapak mektubu ve belgelerle şahsen teslim",
      },
    ],
    offline: [EU_HARMONISED_PDF],
    sources: [
      {
        label_tr: "ApplyVisa",
        href: "https://applyvisa.um.dk/NVP.App/frontpage",
        proves_tr: "Türkiye ikametiyle İzlanda için birincil online form",
      },
      {
        label_tr: "ApplyVisa — temsil edilen ülkeler açıklaması",
        href: "https://applyvisa.um.dk/",
        proves_tr: "Danimanya'nın İzlanda adına vize kabul ettiğini doğrular",
      },
      {
        label_tr: "VFS one-pager — Danimarka / Türkiye (İzlanda dahil)",
        href: "https://visa.vfsglobal.com/one-pager/denmark/Turkey/english/",
        proves_tr: "Vize türü: 'countries represented by Denmark — Iceland'",
      },
    ],
    notes_tr:
      "İzlanda AB üyesi değil; Schengen geçerli. Türkiye'de ayrı İzlanda konsolosluğu yok — Danimarka Ankara temsil eder. Form İzlanda ana destinasyon seçilerek ApplyVisa'da doldurulur.",
    lastVerified: "2026-05",
  },
  {
    id: "malta",
    label_tr: "Malta",
    channel: "hybrid",
    verification: "partial",
    summary_tr: "Malta Schengen VFS; form PDF/online VFS Malta sayfasında.",
    ...vfsTr("malta", "Malta", "https://visa.vfsglobal.com/tur/tr/mlt/visa-type", "turist"),
    lastVerified: "2026-03",
  },
  {
    id: "luxembourg",
    label_tr: "Lüksemburg",
    channel: "hybrid",
    verification: "partial",
    summary_tr: "Lüksemburg Schengen VFS; küçük üye ülke — VFS checklist birincil kaynak.",
    ...vfsTr("luxembourg", "Lüksemburg", "https://visa.vfsglobal.com/tur/en/lux/visa-type", "tourist"),
    lastVerified: "2026-03",
  },
  {
    id: "northMacedonia",
    label_tr: "Kuzey Makedonya",
    channel: "offline_ok",
    verification: "verified",
    summary_tr:
      "Türkiye Cumhuriyeti vatandaşları, 180 gün içinde 90 günü aşmamak kaydıyla turistik ve ticari amaçlı seyahatlerde vizeden muaftır. Çalışma, eğitim veya 90 günü aşan konaklamalar için ülkenin diplomatik temsilciliklerine şahsen vize başvurusu yapılır.",
    applicationCenter: {
      label_tr: "Kuzey Makedonya diplomatik temsilcilikleri (Türkiye)",
      href: "https://mfa.gov.mk/en-GB/ambasadi?region=europe",
      proves_tr:
        "Resmi elçilik listesi — Ankara büyükelçiliği ve İstanbul başkonsolosluğu; vize başvurusu şahsen",
    },
    online: [
      {
        label_tr: "T.C. Dışişleri — Kuzey Makedonya (vize muafiyeti)",
        href: "https://www.mfa.gov.tr/makedonya.tr.mfa",
        proves_tr:
          "Resmi — kısa süreli seyahatte vize muafiyeti; öğrenim ve çalışma amaçlı seyahatlerde vize gerekir",
      },
    ],
    offline: [
      {
        label_tr: "Vize başvuru prosedürü (şahsen, diplomatik temsilcilik)",
        href: "https://mfa.gov.mk/en-GB/konzularni-uslugi/postapka-za-izdavanje-na-viza",
        proves_tr:
          "Kuzey Makedonya Dışişleri — başvuru en geç 15 gün önce, en erken 6 ay önce; form ve evrak şahsen teslim",
      },
      {
        label_tr: "Vize türleri (C kısa / D uzun süreli)",
        href: "https://mfa.gov.mk/en-GB/konzularni-uslugi/vidovi-vizi-za-vlez-vo-rsm",
        proves_tr: "Çalışma, eğitim ve 90 günü aşan kalışlar için uygun vize türü ve evrak listesi",
      },
    ],
    sources: [
      {
        label_tr: "T.C. Dışişleri — Kuzey Makedonya",
        href: "https://www.mfa.gov.tr/makedonya.tr.mfa",
        proves_tr: "Türk vatandaşları için 90/180 vize muafiyeti ve istisnalar",
      },
      {
        label_tr: "Kuzey Makedonya Dışişleri — vize prosedürü",
        href: "https://mfa.gov.mk/en-GB/konzularni-uslugi/postapka-za-izdavanje-na-viza",
        proves_tr: "Vize gerektiren seyahatlerde şahsen başvuru",
      },
      {
        label_tr: "Elçilikler (Türkiye dahil)",
        href: "https://mfa.gov.mk/en-GB/ambasadi?region=europe",
        proves_tr: "Ankara ve İstanbul temsilcilikleri",
      },
    ],
    lastVerified: "2026-05",
    notes_tr:
      "Schengen üyesi değil; AB harmonize Schengen formu turistik/ticari kısa ziyaretlerde gerekmez. Pasaportla giriş; kimlik kartı ile giriş mümkün değil.",
  },
];
