/**
 * Uzun dönem resmi form yardımcısı — şema tanımları
 *
 * Schengen/US application-form ile aynı export/depot hattını paylaşır;
 * alan listesi ve adımlar ülke paketinden gelir (JSON).
 */

export type LongTermFormFieldType =
  | "text"
  | "textarea"
  | "date"
  | "date_dmy"
  | "email"
  | "phone"
  | "select"
  | "radio"
  | "checkbox"
  | "checkbox_group"
  | "info"
  | "embassy_stamp";

export type LongTermFormFieldOption = {
  value: string;
  label_tr: string;
  label_en?: string;
};

/** Resmi form satır numarası (9511: 1.3, 3.11 vb.) */
export type LongTermFormField = {
  id: string;
  /** Resmi bölüm numarası */
  section_ref?: string;
  label_tr: string;
  label_en?: string;
  label_nl?: string;
  type: LongTermFormFieldType;
  required?: boolean;
  /** Büyükelçilik doldurur — kullanıcı salt okunur */
  embassy_filled?: boolean;
  placeholder?: string;
  help_tr?: string;
  options?: LongTermFormFieldOption[];
  /** Koşullu görünürlük — motor v2 */
  show_when?: string;
};

export type LongTermFormStep = {
  id: string;
  title_tr: string;
  title_en?: string;
  description_tr?: string;
  /** Resmi form bölüm numaraları */
  official_sections?: string[];
  fields: LongTermFormField[];
};

export type LongTermFormRouteType =
  | "family_mvv_9511"
  | "family_ofii_11436"
  | "family_vow_d"
  | "family_rwr_plus_at"
  | "family_sem_ch"
  | "work_permit"
  | "family_9512";

export type LongTermFormPack = {
  country: string;
  country_code: string;
  form_id: string;
  form_version: string;
  form_title_tr: string;
  form_title_en?: string;
  route_type: LongTermFormRouteType;
  process_type: "ind_driven" | "consulate_driven" | "ofii_driven";
  source_pdf_url?: string;
  source_form_url: string;
  /** IND süreç / rehber sayfası (MVV yurtdışından) */
  source_process_url?: string;
  last_updated: string;
  /** IND postası — büyükelçilik tarihinden itibaren hafta */
  submission_deadline_weeks?: number;
  authority: {
    primary: string;
    secondary?: string;
    embassy_tr?: string;
  };
  steps: LongTermFormStep[];
  /** Yazdırma / özet için ek notlar */
  submission_notes_tr?: string[];
  /** Aile birleşimi assessment ile ön doldurma eşlemesi */
  assessment_prefill_map?: Record<string, string>;
};

export type LongTermFormRegistryEntry = {
  country_code: string;
  route_type: LongTermFormRouteType;
  pack: LongTermFormPack;
};

/** Wizard state — export için düz JSON */
export type LongTermFormData = {
  meta: {
    country_code: string;
    form_id: string;
    form_version: string;
    route_type: LongTermFormRouteType;
  };
  values: Record<string, string | boolean | string[]>;
};
