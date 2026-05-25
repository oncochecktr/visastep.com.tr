import { emptyApplicationForm } from "./defaults";
import { emptyImmediateRelative } from "./immediate-relative";
import { emptyUsVisit } from "./us-visit";
import type { ApplicationFormData } from "./types";

/**
 * Aynı seyahat / aile (kardeş vb.) için formu kopyalar:
 * adres, seyahat, işveren şablonu korunur; kişiye özel alanlar temizlenir.
 */
export function duplicateForNewApplicant(source: ApplicationFormData): ApplicationFormData {
  const empty = emptyApplicationForm();
  const data: ApplicationFormData = JSON.parse(JSON.stringify(source)) as ApplicationFormData;

  data.personal = {
    ...empty.personal,
    birthCountry: source.personal.birthCountry,
    nationality: source.personal.nationality,
    birthNationality: source.personal.birthNationality,
    otherNationalities: source.personal.otherNationalities,
    visaApplicationLocation: source.personal.visaApplicationLocation,
    hasOtherNationality: source.personal.hasOtherNationality,
    otherNationalityHasPassport: "",
    otherNationalityPassportNumber: "",
    permanentResidentElsewhere: source.personal.permanentResidentElsewhere,
    permanentResidentCountry: source.personal.permanentResidentCountry,
  };

  data.passport = { ...empty.passport };

  data.address = {
    ...source.address,
    contactEmail: "",
    otherEmailsDetails: "",
    socialMediaAccounts: source.address.socialMediaAccounts.map((a) => ({
      platform: a.platform,
      identifier: "",
    })),
  };

  data.family = {
    ...source.family,
    spouseSurname: "",
    spouseGivenNames: "",
    spouseBirthDate: "",
    spouseNationality: "",
    spouseBirthCity: "",
    spouseBirthCityDoesNotKnow: "",
    spouseBirthCountry: "",
    spouseAddressType: "",
    numberOfFormerSpouses: "",
    formerSpouses: empty.family.formerSpouses,
    immediateRelatives: [emptyImmediateRelative()],
  };

  data.previousUsTravel = {
    ...empty.previousUsTravel,
    everBeenInUs: source.previousUsTravel.everBeenInUs === "yes" ? "" : source.previousUsTravel.everBeenInUs,
    everIssuedUsVisa: "",
    everRefused: "",
    immigrantPetition: "",
    usVisits: [emptyUsVisit()],
  };

  data.travelCompanions = {
    ...source.travelCompanions,
    companions: source.travelCompanions.companions.map((c) => ({
      ...c,
      surname: "",
      givenNames: "",
    })),
  };

  return data;
}
