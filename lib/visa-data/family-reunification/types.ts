/** Aile birleşimi — ülke bazlı canonical belge şeması */

export type FamilyReunificationDoc = {
  id: string;
  title_tr: string;
  title_de?: string;
  required: boolean;
  original_required: boolean;
  required_copies: number;
  translation_required: boolean;
  translation_language?: "de";
  apostille_required: boolean;
  notes?: string;
};

export type FamilyReunificationLanguageRequirement = {
  required: boolean;
  level: string;
  accepted_providers: string[];
  certificate_max_age_months: number;
  notes?: string;
};

export type FamilyReunificationFee = {
  adult: number;
  child: number;
  currency: "EUR";
};

export type FamilyReunificationConditionalDocs = {
  spouse_is_turkish_national?: FamilyReunificationDoc[];
  spouse_is_german?: FamilyReunificationDoc[];
  spouse_is_foreign_national?: FamilyReunificationDoc[];
  spouse_is_refugee?: FamilyReunificationDoc[];
  /** Önceki evlilik / vefat — duruma göre */
  previous_marriage_or_death?: FamilyReunificationDoc[];
};

export type FamilyReunificationCountryPack = {
  country: string;
  country_code: string;
  type: "spouse_reunification";
  source: string;
  last_updated: string;
  fee: FamilyReunificationFee;
  language_requirement?: FamilyReunificationLanguageRequirement;
  /** Orijinal + 2 fotokopi kuralı bu blok için geçerli (kaynak metni) */
  originals_and_two_copies_rule: boolean;
  documents: {
    base: FamilyReunificationDoc[];
    marriage: FamilyReunificationDoc[];
    conditional: FamilyReunificationConditionalDocs;
    children: FamilyReunificationDoc[];
  };
};
