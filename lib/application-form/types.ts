import type { SocialMediaAccount } from "./social-media-account";
import type { TravelCompanionEntry } from "./travel-companion";
import type { FormerSpouseEntry } from "./former-spouse";
import type { InstitutionAttendanceEntry } from "./institution-attendance";
import type { LanguageEntry } from "./language-entry";
import type { OrganizationEntry } from "./organization-entry";
import type { TravelCountryEntry } from "./travel-country-entry";
import type { PreviousEmployerEntry } from "./previous-employer";
import type { ImmediateRelativeEntry } from "./immediate-relative";
import type { UsVisitEntry } from "./us-visit";

export type {
  FormerSpouseEntry,
  ImmediateRelativeEntry,
  InstitutionAttendanceEntry,
  LanguageEntry,
  OrganizationEntry,
  PreviousEmployerEntry,
  TravelCountryEntry,
  TravelCompanionEntry,
  UsVisitEntry,
};
import type { UsFormStepId } from "./us-steps";
import type { SecurityBackgroundInfo } from "./security-background-questions";

export type { SecurityBackgroundInfo };

export const APPLICATION_FORM_VERSION = 1 as const;

export const FORM_STEP_IDS = [
  "personal",
  "passport",
  "address",
  "profession",
  "travel",
  "education",
] as const;

export type SchengenFormStepId = (typeof FORM_STEP_IDS)[number];
export type FormStepId = SchengenFormStepId | UsFormStepId;

export type PersonalInfo = {
  firstName: string;
  lastName: string;
  maidenName: string;
  fullNameNativeAlphabet: string;
  birthDate: string;
  birthPlace: string;
  birthCountry: string;
  gender: string;
  nationality: string;
  hasOtherNationality: string;
  otherNationalityHasPassport: string;
  otherNationalityPassportNumber: string;
  permanentResidentElsewhere: string;
  permanentResidentCountry: string;
  nationalIdNumber: string;
  /** DS-160 Getting Started: başvuru yeri (İstanbul / Ankara) */
  visaApplicationLocation: string;
  usSsn: string;
  usTaxId: string;
  maritalStatus: string;
  phone: string;
  email: string;
};

export type PassportInfo = {
  tcKimlikNo: string;
  passportType: string;
  passportNumber: string;
  issuingAuthority: string;
  issueCity: string;
  issueCountryRegion: string;
  issueDate: string;
  expiryDate: string;
  issuePlace: string;
  hasLostOrStolenPassport: string;
  lostPassportNumber: string;
  lostPassportIssuingCountry: string;
  lostPassportExplanation: string;
  hasOldPassports: string;
  oldPassportNotes: string;
};

export type AddressInfo = {
  street: string;
  city: string;
  country: string;
  postalCode: string;
  yearsAtAddress: string;
  homeAddressLine1: string;
  homeDistrict: string;
  homeCity: string;
  homePostalCode: string;
  homeCountry: string;
  primaryPhone: string;
  secondaryPhone: string;
  workPhone: string;
  otherPhonesLastFiveYears: string;
  otherPhonesDetails: string;
  contactEmail: string;
  otherEmailsLastFiveYears: string;
  otherEmailsDetails: string;
  /** @deprecated Taslak uyumu — yeni kayıtlar socialMediaAccounts kullanır */
  socialMediaPlatform: string;
  socialMediaAccounts: SocialMediaAccount[];
  otherWebsitesLastFiveYears: string;
  otherWebsitesDetails: string;
};

export type ProfessionInfo = {
  occupation: string;
  /** DS-160: Present Occupation kodu (A, B, S, …) */
  presentOccupation: string;
  employer: string;
  employerAddress: string;
  employerStreet1: string;
  employerStreet2: string;
  employerCity: string;
  employerState: string;
  employerStateDoesNotApply: string;
  employerZip: string;
  employerZipDoesNotApply: string;
  employerPhone: string;
  employerCountry: string;
  monthlyIncome: string;
  monthlyIncomeDoesNotApply: string;
  employmentStartDate: string;
  jobDuties: string;
  notEmployedExplain: string;
  previouslyEmployed: string;
  previousEmployers: PreviousEmployerEntry[];
  attendedSecondaryPlus: string;
  institutions: InstitutionAttendanceEntry[];
  belongsToClanOrTribe: string;
  clanOrTribeName: string;
  languages: LanguageEntry[];
  traveledLastFiveYears: string;
  travelCountries: TravelCountryEntry[];
  belongedToOrganization: string;
  organizations: OrganizationEntry[];
  specializedSkills: string;
  specializedSkillsExplain: string;
  servedInMilitary: string;
  militaryCountry: string;
  militaryBranch: string;
  militaryRank: string;
  militarySpecialty: string;
  militaryDateFrom: string;
  militaryDateTo: string;
  paramilitaryInvolvement: string;
  paramilitaryExplain: string;
};

export type TravelInfo = {
  purpose: string;
  destinationCountry: string;
  arrivalDate: string;
  departureDate: string;
  accommodation: string;
  previousVisit: string;
  previousVisitNotes: string;
  specificTravelPlans: string;
  lengthOfStay: string;
  lengthOfStayUnit: string;
  usStayStreet1: string;
  usStayStreet2: string;
  usStayCity: string;
  usStayState: string;
  usStayZip: string;
  tripPayer: string;
  tripPayerOtherSurname: string;
  tripPayerOtherGivenNames: string;
  tripPayerOtherPhone: string;
  tripPayerOtherEmail: string;
  tripPayerOtherEmailDoesNotApply: string;
  tripPayerOtherRelationship: string;
  tripPayerAddressSameAsHome: string;
  itineraryArrivalDate: string;
  itineraryArrivalFlight: string;
  itineraryArrivalCity: string;
  itineraryDepartureDate: string;
  itineraryDepartureFlight: string;
  itineraryDepartureCity: string;
  visitLocations: string[];
};

export type EducationInfo = {
  level: string;
  schoolName: string;
  graduationYear: string;
  fieldOfStudy: string;
};

/** DS-160: Travel Companions */
export type TravelCompanionsInfo = {
  othersTraveling: string;
  travelingAsGroup: string;
  groupName: string;
  companions: TravelCompanionEntry[];
};

/** DS-160: Previous U.S. Travel */
export type PreviousUsTravelInfo = {
  everBeenInUs: string;
  usVisits: UsVisitEntry[];
  usDriversLicense: string;
  everIssuedUsVisa: string;
  lastVisaIssueDate: string;
  visaNumber: string;
  visaNumberUnknown: string;
  applyingSameVisaType: string;
  applyingSameCountryLocation: string;
  tenPrinted: string;
  visaLostOrStolen: string;
  visaLostOrStolenYear: string;
  visaLostOrStolenExplain: string;
  visaCancelledOrRevoked: string;
  visaCancelledOrRevokedExplain: string;
  everRefused: string;
  refusedExplain: string;
  immigrantPetition: string;
  immigrantPetitionExplain: string;
};

/** DS-160: U.S. Contact */
export type UsContactInfo = {
  contactSurname: string;
  contactGivenNames: string;
  contactPersonDoesNotKnow: string;
  organizationName: string;
  organizationDoesNotKnow: string;
  relationship: string;
  usStreet1: string;
  usStreet2: string;
  usCity: string;
  usState: string;
  usZip: string;
  phone: string;
  email: string;
  emailDoesNotApply: string;
};

/** DS-160: Family */
export type FamilyInfo = {
  fatherSurname: string;
  fatherSurnameDoesNotKnow: string;
  fatherGivenNames: string;
  fatherGivenNamesDoesNotKnow: string;
  fatherBirthDate: string;
  fatherBirthDateDoesNotKnow: string;
  fatherInUs: string;
  motherSurname: string;
  motherSurnameDoesNotKnow: string;
  motherGivenNames: string;
  motherGivenNamesDoesNotKnow: string;
  motherBirthDate: string;
  motherBirthDateDoesNotKnow: string;
  motherInUs: string;
  motherStatus: string;
  immediateRelativesInUs: string;
  immediateRelatives: ImmediateRelativeEntry[];
  otherRelativesInUs: string;
  spouseSurname: string;
  spouseGivenNames: string;
  spouseBirthDate: string;
  spouseNationality: string;
  spouseBirthCity: string;
  spouseBirthCityDoesNotKnow: string;
  spouseBirthCountry: string;
  spouseAddressType: string;
  numberOfFormerSpouses: string;
  formerSpouses: FormerSpouseEntry[];
};

export type ApplicationFormData = {
  personal: PersonalInfo;
  passport: PassportInfo;
  address: AddressInfo;
  profession: ProfessionInfo;
  travel: TravelInfo;
  education: EducationInfo;
  travelCompanions: TravelCompanionsInfo;
  previousUsTravel: PreviousUsTravelInfo;
  usContact: UsContactInfo;
  family: FamilyInfo;
  securityBackground: SecurityBackgroundInfo;
};

export type ApplicationFormDraft = {
  version: typeof APPLICATION_FORM_VERSION;
  currentStep: number;
  updatedAt: string;
  data: ApplicationFormData;
};

export type ApplicationExport = {
  meta: {
    version: typeof APPLICATION_FORM_VERSION;
    exportSchema: 2;
    exportedAt: string;
    source: "visastep-web";
    locale: string;
    formFlow?: "general" | "us" | "schengen";
    visaPurpose?: string;
    validation?: {
      completionPercent: number;
      stepsComplete: number;
      stepsTotal: number;
      missingFields: string[];
      warnings: string[];
      readyToSubmit: boolean;
    };
  };
  applicant: Record<string, unknown>;
};
