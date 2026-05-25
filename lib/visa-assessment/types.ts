/** Profil analizi — tipler. Sonnet kodu bu sözleşmeye uyarsa entegrasyon kolay olur. */

export type AssessmentFlow = "us" | "schengen";

/** Skor bandı — kullanıcıya yüzde değil kategori gösterilir */
export type AssessmentBand = "weak" | "developing" | "solid" | "strong";

export type AssessmentInput = {
  flow: AssessmentFlow;
  /** Serbest alanlar — soru setine göre genişletilecek */
  answers: Record<string, string | number | boolean | string[]>;
};

export type AssessmentFactor = {
  id: string;
  label: string;
  weight: number;
  score: number;
  note?: string;
};

export type AssessmentScenario = {
  id: string;
  title: string;
  body: string;
};

export type AssessmentResult = {
  band: AssessmentBand;
  /** 0–100 internal only — UI'da band tercih edilir */
  rawScore: number;
  factors: AssessmentFactor[];
  summary: string;
  warnings: string[];
  rejectionAnalysis?: string;
  scenarios: AssessmentScenario[];
  whatsappMessage: string;
  generatedAt: string;
};

export type StoredAssessment = {
  id: string;
  createdAt: string;
  title: string;
  flow: AssessmentFlow;
  input: AssessmentInput;
  result: AssessmentResult;
};
