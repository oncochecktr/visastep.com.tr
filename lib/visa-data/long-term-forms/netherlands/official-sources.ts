/** Resmi IND / Netherlands Worldwide kaynakları — kullanıcı arayüzünde link olarak gösterilir. */

export type NetherlandsOfficialSource = {
  label_tr: string;
  href: string;
};

/** Form 9511 — evli eş, yurtdışından MVV + oturum (2025/8) */
export const NL_FORM_9511_SOURCES: NetherlandsOfficialSource[] = [
  {
    label_tr: "Resmi Form 9511 (PDF)",
    href: "https://ind.nl/en/forms/9511.pdf",
  },
  {
    label_tr: "IND — MVV ve oturum başvuru rehberi",
    href: "https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad",
  },
  {
    label_tr: "Randevu — Netherlands Worldwide (Türkiye)",
    href: "https://www.netherlandsworldwide.nl/country/turkiye/tr",
  },
  {
    label_tr: "IND — tüm formlar listesi",
    href: "https://ind.nl/en/forms",
  },
];

export const NL_FORM_9511_PDF_URL = "https://ind.nl/en/forms/9511.pdf";
export const NL_MVV_PROCESS_URL =
  "https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad";
