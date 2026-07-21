/** Çekya çalışma izni — yalnızca resmi kurum bağlantıları (utm yok). */

export type CzechiaOfficialSource = {
  label_tr: string;
  href: string;
  /** Ana omurga: Employee Card sayfasında üst kutuda öne çıkar */
  primary?: boolean;
};

export const CZECHIA_EMPLOYEE_CARD_PRIMARY_SOURCES: CzechiaOfficialSource[] = [
  {
    label_tr: "Çek Dışişleri Bakanlığı — Employee Card",
    href: "https://mzv.gov.cz/jnp/en/information_for_aliens/long_stay_visa/employment_card.html",
    primary: true,
  },
  {
    label_tr: "Yabancılar için resmi portal (ipc.gov.cz) — Employee Card",
    href: "https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permits/employee-card/",
    primary: true,
  },
];

export const CZECHIA_WORK_PERMIT_OFFICIAL_SOURCES: CzechiaOfficialSource[] = [
  ...CZECHIA_EMPLOYEE_CARD_PRIMARY_SOURCES,
  {
    label_tr: "Çekya İstanbul Başkonsolosluğu — vize / randevu bilgisi",
    href: "https://mzv.gov.cz/istanbul/en/information_for_aliens/about_visa/index.html",
  },
  {
    label_tr: "Çek Dışişleri Bakanlığı — genel",
    href: "https://mzv.gov.cz/jnp/en/",
  },
  {
    label_tr: "AB — EU Blue Card (resmi özet)",
    href: "https://ec.europa.eu/immigration/blue-card_en",
  },
] as const;
