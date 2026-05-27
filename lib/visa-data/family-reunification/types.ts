/** Aile birleşimi — ülke bazlı canonical belge şeması */

export type FamilyReunificationProcessType =
  | "consulate_driven"
  | "ind_driven"
  | "ofii_driven";

/** İleride UI / motor dallanması için rota grupları */
export type FamilyReunificationRouteGroup =
  | "standard_partner"
  | "eu_law"
  | "refugee"
  | "child";

export type FamilyReunificationTimeline = {
  /** Büyükelçilik randevusundan sonra IND'ye gönderim süresi (hafta) */
  ind_submission_after_embassy_weeks?: number;
  /** MVV + oturum başvurusu toplama süresi (ay) — standart aile yolu */
  mvv_collection_months?: number;
  /** Mülteci ailesi — IND işlem süresi hedefi (ay) */
  refugee_family_months?: number;
  /** Fransa — belediye görüşü (ay) */
  mayor_opinion_months?: number;
  /** Fransa — valilik kararı üst sınırı (ay) */
  prefecture_decision_months?: number;
  /** VLS-TS — girişten sonra doğrulama (ay) */
  vls_ts_validation_months?: number;
  notes?: string;
};

export type FamilyReunificationAuthority = {
  primary: string;
  secondary?: string;
  /** Türkiye temsilciliği (varsa) */
  embassy_tr?: string;
  notes?: string;
};

export type FamilyReunificationDoc = {
  id: string;
  title_tr: string;
  title_de?: string;
  title_nl?: string;
  title_fr?: string;
  required: boolean;
  original_required: boolean;
  required_copies: number;
  translation_required: boolean;
  translation_language?: "de" | "nl" | "en" | "fr";
  apostille_required: boolean;
  notes?: string;
};

export type FamilyReunificationLanguageRequirement = {
  required: boolean;
  level: string;
  accepted_providers: string[];
  certificate_max_age_months?: number;
  notes?: string;
};

export type FamilyReunificationFee = {
  adult: number;
  child: number;
  currency: "EUR";
  /** Harç tablosu doğrulama notu */
  notes?: string;
};

export type FamilyReunificationIncomeRequirement = {
  monthly_minimum_eur?: number;
  sustainable_income_note?: string;
  notes?: string;
};

export type FamilyReunificationApplicationChannel = {
  primary: string;
  appointment_portal?: string;
  notes?: string;
};

/** Almanya — eş statüsüne göre */
export type GermanyFamilyConditionalDocs = {
  spouse_is_turkish_national?: FamilyReunificationDoc[];
  spouse_is_german?: FamilyReunificationDoc[];
  spouse_is_foreign_national?: FamilyReunificationDoc[];
  spouse_is_refugee?: FamilyReunificationDoc[];
  previous_marriage_or_death?: FamilyReunificationDoc[];
};

/** Fransa — eşin statüsüne göre */
export type FranceFamilyConditionalDocs = {
  spouse_is_french_citizen?: FamilyReunificationDoc[];
  spouse_is_eu_eea?: FamilyReunificationDoc[];
  spouse_has_titre_regroupement?: FamilyReunificationDoc[];
  spouse_is_refugee?: FamilyReunificationDoc[];
  previous_marriage_or_death?: FamilyReunificationDoc[];
};

/** Belçika — eş / sponsor statüsü */
export type BelgiumFamilyConditionalDocs = {
  spouse_is_belgian?: FamilyReunificationDoc[];
  spouse_has_residence?: FamilyReunificationDoc[];
  previous_marriage_or_death?: FamilyReunificationDoc[];
};

/** Avusturya — eş / sponsor statüsü */
export type AustriaFamilyConditionalDocs = {
  spouse_is_austrian?: FamilyReunificationDoc[];
  spouse_has_rwr?: FamilyReunificationDoc[];
  previous_marriage_or_death?: FamilyReunificationDoc[];
};

/** İsviçre — eş / sponsor statüsü */
export type SwitzerlandFamilyConditionalDocs = {
  spouse_is_swiss?: FamilyReunificationDoc[];
  spouse_has_permit_bc?: FamilyReunificationDoc[];
  previous_marriage_or_death?: FamilyReunificationDoc[];
};

/** Hollanda — sponsor / süreç odaklı */
export type NetherlandsFamilyConditionalDocs = {
  sponsor_is_dutch_citizen?: FamilyReunificationDoc[];
  sponsor_has_residence_permit?: FamilyReunificationDoc[];
  sponsor_is_eu_eea?: FamilyReunificationDoc[];
  sponsor_is_refugee?: FamilyReunificationDoc[];
  previous_marriage_or_death?: FamilyReunificationDoc[];
};

export type FamilyReunificationConditionalDocs = GermanyFamilyConditionalDocs &
  NetherlandsFamilyConditionalDocs &
  FranceFamilyConditionalDocs &
  BelgiumFamilyConditionalDocs &
  AustriaFamilyConditionalDocs &
  SwitzerlandFamilyConditionalDocs;

export type FamilyReunificationChildrenDocs = {
  base: FamilyReunificationDoc[];
  conditional: {
    parents_divorced?: FamilyReunificationDoc[];
    parent_deceased?: FamilyReunificationDoc[];
    parent_remaining_in_turkey?: FamilyReunificationDoc[];
    parent_is_refugee?: FamilyReunificationDoc[];
    child_age_16_18_independent?: FamilyReunificationDoc[];
    sole_custody?: FamilyReunificationDoc[];
  };
};

export type FamilyReunificationCountryPack = {
  country: string;
  country_code: string;
  type: "spouse_reunification";
  /** consulate_driven (DE) | ind_driven (NL) — UI/ motor davranışı */
  process_type: FamilyReunificationProcessType;
  /** v1'de aktif rotalar; ileride motor filtreler */
  route_groups: FamilyReunificationRouteGroup[];
  authority: FamilyReunificationAuthority;
  timeline: FamilyReunificationTimeline;
  source: string;
  source_title_tr?: string;
  children_source?: string;
  last_updated: string;
  fee: FamilyReunificationFee;
  language_requirement?: FamilyReunificationLanguageRequirement;
  income_requirement?: FamilyReunificationIncomeRequirement;
  application_channel?: FamilyReunificationApplicationChannel;
  originals_and_two_copies_rule: boolean;
  general_notes_tr?: string[];
  documents: {
    base: FamilyReunificationDoc[];
    marriage: FamilyReunificationDoc[];
    conditional: FamilyReunificationConditionalDocs;
    children: FamilyReunificationChildrenDocs;
  };
};

/** @deprecated Use GermanyFamilyConditionalDocs — geriye dönük importlar */
export type { GermanyFamilyConditionalDocs as FamilyReunificationGermanyConditionalDocs };
