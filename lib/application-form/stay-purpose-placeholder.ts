import type { ApplicationFormCopy } from "@/lib/locales/application";

type StayPurposeFields = Pick<
  ApplicationFormCopy["fields"],
  | "stayPurposePlaceholderDefault"
  | "stayPurposePlaceholderTuristik"
  | "stayPurposePlaceholderTicari"
  | "stayPurposePlaceholderAile"
  | "stayPurposePlaceholderOgrenci"
  | "stayPurposePlaceholderKulturel"
  | "stayPurposePlaceholderSpor"
  | "stayPurposePlaceholderKonferans"
  | "stayPurposePlaceholderTransit"
  | "stayPurposePlaceholderSaglik"
  | "stayPurposePlaceholderResmi"
  | "stayPurposePlaceholderDiger"
>;

const PLACEHOLDER_KEY: Record<string, keyof StayPurposeFields> = {
  turistik: "stayPurposePlaceholderTuristik",
  ticari: "stayPurposePlaceholderTicari",
  aile: "stayPurposePlaceholderAile",
  ogrenci: "stayPurposePlaceholderOgrenci",
  kulturel: "stayPurposePlaceholderKulturel",
  spor: "stayPurposePlaceholderSpor",
  konferans: "stayPurposePlaceholderKonferans",
  transit: "stayPurposePlaceholderTransit",
  saglik: "stayPurposePlaceholderSaglik",
  resmi: "stayPurposePlaceholderResmi",
  diger: "stayPurposePlaceholderDiger",
};

export function getStayPurposeDetailsPlaceholder(
  purposeKey: string,
  fields: StayPurposeFields,
): string {
  const key = PLACEHOLDER_KEY[purposeKey];
  return key ? fields[key] : fields.stayPurposePlaceholderDefault;
}
