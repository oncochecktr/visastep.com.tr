export type InstitutionAttendanceEntry = {
  institutionName: string;
  street1: string;
  street2: string;
  city: string;
  state: string;
  stateDoesNotApply: string;
  zip: string;
  zipDoesNotApply: string;
  country: string;
  courseOfStudy: string;
  dateFrom: string;
  dateTo: string;
};

export const MAX_INSTITUTIONS = 8;

export function emptyInstitutionAttendance(): InstitutionAttendanceEntry {
  return {
    institutionName: "",
    street1: "",
    street2: "",
    city: "",
    state: "",
    stateDoesNotApply: "",
    zip: "",
    zipDoesNotApply: "",
    country: "",
    courseOfStudy: "",
    dateFrom: "",
    dateTo: "",
  };
}

export function normalizeInstitutionAttendances(raw: unknown): InstitutionAttendanceEntry[] {
  if (!Array.isArray(raw)) return [emptyInstitutionAttendance()];
  const rows: InstitutionAttendanceEntry[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) continue;
    const o = item as Record<string, unknown>;
    rows.push({
      institutionName: typeof o.institutionName === "string" ? o.institutionName : "",
      street1: typeof o.street1 === "string" ? o.street1 : "",
      street2: typeof o.street2 === "string" ? o.street2 : "",
      city: typeof o.city === "string" ? o.city : "",
      state: typeof o.state === "string" ? o.state : "",
      stateDoesNotApply: typeof o.stateDoesNotApply === "string" ? o.stateDoesNotApply : "",
      zip: typeof o.zip === "string" ? o.zip : "",
      zipDoesNotApply: typeof o.zipDoesNotApply === "string" ? o.zipDoesNotApply : "",
      country: typeof o.country === "string" ? o.country : "",
      courseOfStudy: typeof o.courseOfStudy === "string" ? o.courseOfStudy : "",
      dateFrom: typeof o.dateFrom === "string" ? o.dateFrom : "",
      dateTo: typeof o.dateTo === "string" ? o.dateTo : "",
    });
  }
  const capped = rows.slice(0, MAX_INSTITUTIONS);
  return capped.length ? capped : [emptyInstitutionAttendance()];
}

export function isInstitutionAttendanceComplete(e: InstitutionAttendanceEntry): boolean {
  return Boolean(
    e.institutionName.trim() &&
      e.street1.trim() &&
      e.city.trim() &&
      e.country.trim() &&
      e.courseOfStudy.trim() &&
      e.dateFrom.trim() &&
      e.dateTo.trim() &&
      (e.stateDoesNotApply === "yes" || e.state.trim()) &&
      (e.zipDoesNotApply === "yes" || e.zip.trim()),
  );
}
