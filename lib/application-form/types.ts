import type { SocialMediaAccount } from "./social-media-account";
import type { AdditionalPointOfContactEntry } from "./additional-point-of-contact";
import type { CrewVisaInfo } from "./crew-visa-info";
import type { SevisInfo } from "./sevis-info";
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
  AdditionalPointOfContactEntry,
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
  /** Schengen: doğum uyruğu (güncel uyruktan farklıysa) */
  birthNationality: string;
  /** Schengen: diğer uyruklar (serbest metin) */
  otherNationalities: string;
  /** Schengen: reşit değilse yasal veli bilgileri */
  guardianLastName: string;
  guardianFirstName: string;
  /** Başvuru sahibininkinden farklı mı? (yes/no) */
  guardianAddressDifferent: string;
  guardianAddress: string;
  guardianPhone: string;
  guardianEmail: string;
  guardianNationality: string;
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
  /** Medeni durum «Diğer» seçildiğinde açıklama */
  maritalStatusOther: string;
  /** Schengen 17–18: AB/AEA/İsviçre vatandaşı aile üyesi var mı? */
  hasEuFamilyMember: string;
  euFamilyLastName: string;
  euFamilyFirstName: string;
  euFamilyBirthDate: string;
  euFamilyNationality: string;
  euFamilyDocumentNumber: string;
  /** spouse | child | grandchild | dependent_ascendant | registered_partnership | other */
  euFamilyRelationship: string;
  euFamilyRelationshipOther: string;
  /** Schengen 19: kendi ülkesi dışında ikamet */
  residesOutsideNationalityCountry: string;
  residencePermitDocument: string;
  residencePermitNumber: string;
  residencePermitValidUntil: string;
  phone: string;
  email: string;
};

export type PassportInfo = {
  tcKimlikNo: string;
  passportType: string;
  /** Schengen: «Diğer seyahat belgesi» seçildiğinde açıklama */
  passportTypeOther: string;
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
  /** ABD: DS-160 vize türü anahtarı (B1/B2, F1, …) */
  usVisaPurposeKey: string;
  /** ABD: «Diğer» seçildiğinde açıklama */
  usVisaPurposeOther: string;
  /** Schengen 23: seyahat amacı anahtarı (turistik, ticari, …) */
  schengenPurposeKey: string;
  /** Schengen 24: kalış sebebi ek bilgi */
  stayPurposeDetails: string;
  /** Schengen 23: «Diğer» seçildiğinde açıklama */
  schengenPurposeOther: string;
  /** Schengen 25: gidilecek asıl üye ülke (anahtar) */
  mainDestinationMemberState: string;
  /** Schengen 25: varsa diğer üye ülkeler */
  otherDestinationMemberStates: string;
  /** Schengen 26: ilk giriş yapılacak üye ülke (anahtar) */
  firstEntryMemberState: string;
  /** Schengen 27: talep edilen giriş sayısı (single | double | multiple) */
  requestedEntries: string;
  /** Schengen 28: daha önce Schengen vizesi için parmak izi alındı mı (yes | no) */
  schengenFingerprintsTakenBefore: string;
  /** Schengen 28: biliniyorsa parmak izi alınma tarihi */
  schengenPreviousFingerprintDate: string;
  /** Schengen 28: biliniyorsa vize etiket numarası */
  schengenPreviousVisaStickerNumber: string;
  /** Schengen 29: nihai ülkeye giriş izni gerekli mi (yes | no) */
  finalDestinationEntryPermitRequired: string;
  /** Schengen 29: giriş iznini veren makam */
  finalDestinationEntryPermitIssuedBy: string;
  /** Schengen 29: geçerlilik başlangıcı */
  finalDestinationEntryPermitValidFrom: string;
  /** Schengen 29: geçerlilik bitişi */
  finalDestinationEntryPermitValidUntil: string;
  /** Schengen 30: davetiye / konaklama türü (person | hotel) */
  schengenInvitingType: string;
  /** Schengen 30: davet eden kişi soyadı */
  invitingPersonLastName: string;
  /** Schengen 30: davet eden kişi adı */
  invitingPersonFirstName: string;
  /** Schengen 30: davetiye yoksa otel / konaklama yeri bilgisi */
  invitingHotelOrAccommodation: string;
  /** Schengen 30: posta adresi */
  invitingPostalAddress: string;
  /** Schengen 30: e-posta */
  invitingEmail: string;
  /** Schengen 30: telefon */
  invitingPhone: string;
  /** Schengen 31: davet eden şirket / kurum adı */
  invitingOrganizationName: string;
  /** Schengen 31: şirket / kurum adresi */
  invitingOrganizationAddress: string;
  /** Schengen 31: irtibat kişisi soyadı */
  invitingOrgContactLastName: string;
  /** Schengen 31: irtibat kişisi adı */
  invitingOrgContactFirstName: string;
  /** Schengen 31: irtibat kişisi adresi */
  invitingOrgContactAddress: string;
  /** Schengen 31: irtibat kişisi e-posta */
  invitingOrgContactEmail: string;
  /** Schengen 31: irtibat kişisi telefon */
  invitingOrgContactPhone: string;
  /** Schengen 31: şirket / kurum telefon */
  invitingOrganizationPhone: string;
  /** Schengen 32: masrafları kim karşılıyor (self | sponsor) */
  travelExpensesCoveredBy: string;
  /** Schengen 32: sponsor açıklaması */
  travelExpensesSponsorDetails: string;
  /** Schengen 32: geçim kaynakları (virgülle ayrılmış anahtarlar) */
  subsistenceMeans: string;
  /** Schengen 32: geçim kaynağı — diğer açıklama */
  subsistenceMeansOther: string;
  /** Schengen: tarih/konaklama henüz net değil — yardım istiyorum (yes | no) */
  schengenTravelPlanNeedsHelp: string;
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
  tripPayerAddressStreet1: string;
  tripPayerAddressStreet2: string;
  tripPayerAddressCity: string;
  tripPayerAddressState: string;
  tripPayerAddressStateDoesNotApply: string;
  tripPayerAddressPostalCode: string;
  tripPayerAddressPostalDoesNotApply: string;
  tripPayerAddressCountry: string;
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

export type AdditionalPointOfContactInfo = {
  contacts: AdditionalPointOfContactEntry[];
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
  additionalPointOfContact: AdditionalPointOfContactInfo;
  sevis: SevisInfo;
  crewVisa: CrewVisaInfo;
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
    visaPurposeLabel?: string;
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
