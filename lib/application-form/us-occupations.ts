/** DS-160 Present Occupation (ddlPresentOccupation) kodları. */
export const US_PRESENT_OCCUPATIONS = [
  { value: "A", labelKey: "occAgriculture" as const },
  { value: "AP", labelKey: "occArtist" as const },
  { value: "B", labelKey: "occBusiness" as const },
  { value: "CM", labelKey: "occCommunications" as const },
  { value: "CS", labelKey: "occComputerScience" as const },
  { value: "C", labelKey: "occCulinary" as const },
  { value: "ED", labelKey: "occEducation" as const },
  { value: "EN", labelKey: "occEngineering" as const },
  { value: "G", labelKey: "occGovernment" as const },
  { value: "H", labelKey: "occHomemaker" as const },
  { value: "LP", labelKey: "occLegal" as const },
  { value: "MH", labelKey: "occMedical" as const },
  { value: "M", labelKey: "occMilitary" as const },
  { value: "NS", labelKey: "occNaturalScience" as const },
  { value: "N", labelKey: "occNotEmployed" as const },
  { value: "PS", labelKey: "occPhysicalSciences" as const },
  { value: "RV", labelKey: "occReligious" as const },
  { value: "R", labelKey: "occResearch" as const },
  { value: "RT", labelKey: "occRetired" as const },
  { value: "SS", labelKey: "occSocialScience" as const },
  { value: "S", labelKey: "occStudent" as const },
  { value: "O", labelKey: "occOther" as const },
] as const;

export type UsOccupationLabelKey = (typeof US_PRESENT_OCCUPATIONS)[number]["labelKey"];

/** İşveren / okul adresi ve görev bilgisi gerekir. */
export function occupationNeedsEmployerBlock(code: string): boolean {
  return code !== "" && code !== "N" && code !== "RT" && code !== "H";
}

export function occupationIsStudent(code: string): boolean {
  return code === "S";
}

export function occupationIsNotEmployed(code: string): boolean {
  return code === "N";
}

export function occupationIsMinimal(code: string): boolean {
  return code === "RT" || code === "H";
}

export type UsEmployerDetailFields = {
  employer: string;
  employerStreet1: string;
  employerStreet2: string;
  employerCity: string;
  employerState: string;
  employerStateDoesNotApply: string;
  employerZip: string;
  employerZipDoesNotApply: string;
  employerPhone: string;
  employerCountry: string;
  employmentStartDate: string;
  monthlyIncome: string;
  monthlyIncomeDoesNotApply: string;
  jobDuties: string;
  notEmployedExplain: string;
};

export function emptyUsEmployerDetails(): UsEmployerDetailFields {
  return {
    employer: "",
    employerStreet1: "",
    employerStreet2: "",
    employerCity: "",
    employerState: "",
    employerStateDoesNotApply: "",
    employerZip: "",
    employerZipDoesNotApply: "",
    employerPhone: "",
    employerCountry: "",
    employmentStartDate: "",
    monthlyIncome: "",
    monthlyIncomeDoesNotApply: "",
    jobDuties: "",
    notEmployedExplain: "",
  };
}
