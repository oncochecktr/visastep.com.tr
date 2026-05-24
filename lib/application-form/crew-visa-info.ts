export type CrewVisaInfo = {
  jobTitle: string;
  ownerCompanyName: string;
  ownerCompanyPhone: string;
  usedRecruitingAgency: string;
  agencyName: string;
  agencyContactSurname: string;
  agencyContactGivenNames: string;
  agencyStreet1: string;
  agencyStreet2: string;
  agencyCity: string;
  agencyState: string;
  agencyStateDoesNotApply: string;
  agencyPostalCode: string;
  agencyPostalDoesNotApply: string;
  agencyCountry: string;
  agencyPhone: string;
  servingSeagoingVessel: string;
  vesselName: string;
  vesselIdentificationNumber: string;
};

export function emptyCrewVisaInfo(): CrewVisaInfo {
  return {
    jobTitle: "",
    ownerCompanyName: "",
    ownerCompanyPhone: "",
    usedRecruitingAgency: "",
    agencyName: "",
    agencyContactSurname: "",
    agencyContactGivenNames: "",
    agencyStreet1: "",
    agencyStreet2: "",
    agencyCity: "",
    agencyState: "",
    agencyStateDoesNotApply: "",
    agencyPostalCode: "",
    agencyPostalDoesNotApply: "",
    agencyCountry: "",
    agencyPhone: "",
    servingSeagoingVessel: "",
    vesselName: "",
    vesselIdentificationNumber: "",
  };
}

export function emptyCrewAgencyFields(): Pick<
  CrewVisaInfo,
  | "agencyName"
  | "agencyContactSurname"
  | "agencyContactGivenNames"
  | "agencyStreet1"
  | "agencyStreet2"
  | "agencyCity"
  | "agencyState"
  | "agencyStateDoesNotApply"
  | "agencyPostalCode"
  | "agencyPostalDoesNotApply"
  | "agencyCountry"
  | "agencyPhone"
> {
  return {
    agencyName: "",
    agencyContactSurname: "",
    agencyContactGivenNames: "",
    agencyStreet1: "",
    agencyStreet2: "",
    agencyCity: "",
    agencyState: "",
    agencyStateDoesNotApply: "",
    agencyPostalCode: "",
    agencyPostalDoesNotApply: "",
    agencyCountry: "",
    agencyPhone: "",
  };
}

export function emptyCrewVesselFields(): Pick<
  CrewVisaInfo,
  "vesselName" | "vesselIdentificationNumber"
> {
  return {
    vesselName: "",
    vesselIdentificationNumber: "",
  };
}
