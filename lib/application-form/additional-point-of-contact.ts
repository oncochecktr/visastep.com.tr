export type AdditionalPointOfContactEntry = {
  surname: string;
  givenNames: string;
  street1: string;
  street2: string;
  city: string;
  state: string;
  stateDoesNotApply: string;
  postalCode: string;
  postalDoesNotApply: string;
  country: string;
  phone: string;
  phoneDoesNotApply: string;
  email: string;
  emailDoesNotApply: string;
};

export const MIN_ADDITIONAL_POINT_OF_CONTACTS = 2;
export const MAX_ADDITIONAL_POINT_OF_CONTACTS = 6;

export function emptyAdditionalPointOfContact(): AdditionalPointOfContactEntry {
  return {
    surname: "",
    givenNames: "",
    street1: "",
    street2: "",
    city: "",
    state: "",
    stateDoesNotApply: "",
    postalCode: "",
    postalDoesNotApply: "",
    country: "",
    phone: "",
    phoneDoesNotApply: "",
    email: "",
    emailDoesNotApply: "",
  };
}

export function defaultAdditionalPointsOfContact(): AdditionalPointOfContactEntry[] {
  return [emptyAdditionalPointOfContact(), emptyAdditionalPointOfContact()];
}

export function normalizeAdditionalPointsOfContact(raw: unknown): AdditionalPointOfContactEntry[] {
  if (!Array.isArray(raw)) return defaultAdditionalPointsOfContact();
  const rows: AdditionalPointOfContactEntry[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) continue;
    const o = item as Record<string, unknown>;
    rows.push({
      surname: typeof o.surname === "string" ? o.surname : "",
      givenNames: typeof o.givenNames === "string" ? o.givenNames : "",
      street1: typeof o.street1 === "string" ? o.street1 : "",
      street2: typeof o.street2 === "string" ? o.street2 : "",
      city: typeof o.city === "string" ? o.city : "",
      state: typeof o.state === "string" ? o.state : "",
      stateDoesNotApply: typeof o.stateDoesNotApply === "string" ? o.stateDoesNotApply : "",
      postalCode: typeof o.postalCode === "string" ? o.postalCode : "",
      postalDoesNotApply: typeof o.postalDoesNotApply === "string" ? o.postalDoesNotApply : "",
      country: typeof o.country === "string" ? o.country : "",
      phone: typeof o.phone === "string" ? o.phone : "",
      phoneDoesNotApply: typeof o.phoneDoesNotApply === "string" ? o.phoneDoesNotApply : "",
      email: typeof o.email === "string" ? o.email : "",
      emailDoesNotApply: typeof o.emailDoesNotApply === "string" ? o.emailDoesNotApply : "",
    });
  }
  while (rows.length < MIN_ADDITIONAL_POINT_OF_CONTACTS) {
    rows.push(emptyAdditionalPointOfContact());
  }
  return rows.slice(0, MAX_ADDITIONAL_POINT_OF_CONTACTS);
}
