/** Resmi Belçika aile birleşimi kaynakları */

export type BelgiumOfficialSource = {
  label_tr: string;
  href: string;
};

export const BE_FAMILY_REUNIFICATION_SOURCES: BelgiumOfficialSource[] = [
  {
    label_tr: "IBZ — Visa D aile birleşimi (resmi süreç)",
    href: "https://dofi.ibz.be/en/themes/ressortissants-dun-pays-tiers/regroupement-familial/visa-d-application-family-reunification",
  },
  {
    label_tr: "Visa On Web (VOW) — çevrimiçi başvuru",
    href: "https://visaonweb.diplomatie.be/",
  },
  {
    label_tr: "VFS Global — Belçika vize (Türkiye)",
    href: "https://visa.vfsglobal.com/tur/tr/bel",
  },
  {
    label_tr: "Belçika Dışişleri — Türkiye",
    href: "https://turkiye.diplomatie.belgium.be/en/belgium-turkiye",
  },
  {
    label_tr: "IBZ — eş / partner şartları (sponsor)",
    href: "https://dofi.ibz.be/en/themes/third-country-nationals/family-reunification/sponsor-third-country-national/residing-0",
  },
];

export const BE_VOW_URL = "https://visaonweb.diplomatie.be/";
export const BE_VFS_TR_URL = "https://visa.vfsglobal.com/tur/tr/bel";
