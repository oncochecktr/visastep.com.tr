export type PreviousEmployerEntry = {
  employerName: string;
  street1: string;
  street2: string;
  city: string;
  state: string;
  stateDoesNotApply: string;
  zip: string;
  zipDoesNotApply: string;
  country: string;
  phone: string;
  jobTitle: string;
  supervisorSurname: string;
  supervisorSurnameDoesNotKnow: string;
  supervisorGivenNames: string;
  supervisorGivenNamesDoesNotKnow: string;
  dateFrom: string;
  dateTo: string;
  duties: string;
};

export const MAX_PREVIOUS_EMPLOYERS = 5;

export function emptyPreviousEmployer(): PreviousEmployerEntry {
  return {
    employerName: "",
    street1: "",
    street2: "",
    city: "",
    state: "",
    stateDoesNotApply: "",
    zip: "",
    zipDoesNotApply: "",
    country: "",
    phone: "",
    jobTitle: "",
    supervisorSurname: "",
    supervisorSurnameDoesNotKnow: "",
    supervisorGivenNames: "",
    supervisorGivenNamesDoesNotKnow: "",
    dateFrom: "",
    dateTo: "",
    duties: "",
  };
}

export function normalizePreviousEmployers(raw: unknown): PreviousEmployerEntry[] {
  if (!Array.isArray(raw)) return [emptyPreviousEmployer()];
  const rows: PreviousEmployerEntry[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) continue;
    const o = item as Record<string, unknown>;
    rows.push({
      employerName: typeof o.employerName === "string" ? o.employerName : "",
      street1: typeof o.street1 === "string" ? o.street1 : "",
      street2: typeof o.street2 === "string" ? o.street2 : "",
      city: typeof o.city === "string" ? o.city : "",
      state: typeof o.state === "string" ? o.state : "",
      stateDoesNotApply: typeof o.stateDoesNotApply === "string" ? o.stateDoesNotApply : "",
      zip: typeof o.zip === "string" ? o.zip : "",
      zipDoesNotApply: typeof o.zipDoesNotApply === "string" ? o.zipDoesNotApply : "",
      country: typeof o.country === "string" ? o.country : "",
      phone: typeof o.phone === "string" ? o.phone : "",
      jobTitle: typeof o.jobTitle === "string" ? o.jobTitle : "",
      supervisorSurname: typeof o.supervisorSurname === "string" ? o.supervisorSurname : "",
      supervisorSurnameDoesNotKnow:
        typeof o.supervisorSurnameDoesNotKnow === "string" ? o.supervisorSurnameDoesNotKnow : "",
      supervisorGivenNames: typeof o.supervisorGivenNames === "string" ? o.supervisorGivenNames : "",
      supervisorGivenNamesDoesNotKnow:
        typeof o.supervisorGivenNamesDoesNotKnow === "string"
          ? o.supervisorGivenNamesDoesNotKnow
          : "",
      dateFrom: typeof o.dateFrom === "string" ? o.dateFrom : "",
      dateTo: typeof o.dateTo === "string" ? o.dateTo : "",
      duties: typeof o.duties === "string" ? o.duties : "",
    });
  }
  const capped = rows.slice(0, MAX_PREVIOUS_EMPLOYERS);
  return capped.length ? capped : [emptyPreviousEmployer()];
}

export function isPreviousEmployerComplete(e: PreviousEmployerEntry): boolean {
  const supervisorOk =
    (e.supervisorSurnameDoesNotKnow === "yes" || e.supervisorSurname.trim()) &&
    (e.supervisorGivenNamesDoesNotKnow === "yes" || e.supervisorGivenNames.trim());
  return Boolean(
    e.employerName.trim() &&
      e.street1.trim() &&
      e.city.trim() &&
      e.country.trim() &&
      e.phone.trim() &&
      e.jobTitle.trim() &&
      supervisorOk &&
      e.dateFrom.trim() &&
      e.dateTo.trim() &&
      e.duties.trim() &&
      (e.stateDoesNotApply === "yes" || e.state.trim()) &&
      (e.zipDoesNotApply === "yes" || e.zip.trim()),
  );
}
