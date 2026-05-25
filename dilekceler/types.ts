export type DilekceCategoryId =
  | "turistik"
  | "ticari"
  | "aile-ziyareti"
  | "kulturel"
  | "ogrenci";

export type LocalizedText = {
  tr: string;
  en: string;
  ru: string;
};

export type DilekceFieldType = "text" | "textarea" | "date";

export type DilekceField = {
  key: string;
  type: DilekceFieldType;
  label: LocalizedText;
  placeholder?: LocalizedText;
  required?: boolean;
  rows?: number;
};

export type DilekceCategory = {
  id: DilekceCategoryId;
  slug: DilekceCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
};

export type DilekceTemplate = {
  id: string;
  categoryId: DilekceCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  /** Schengen / konsolosluk bağlamı notu */
  consulateHint: LocalizedText;
  fields: DilekceField[];
  body: string;
  sampleValues: Record<string, string>;
};
