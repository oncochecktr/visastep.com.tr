export type SevisInfo = {
  sevisId: string;
  /** J1 — DS-2019 program number (e.g. G-7-12345) */
  programNumber: string;
  /** J1 — «Do you intend to study in the U.S.?» */
  intendToStudyInUs: string;
  schoolName: string;
  courseOfStudy: string;
  schoolStreet1: string;
  schoolStreet2: string;
  schoolCity: string;
  schoolState: string;
  schoolZip: string;
};

export function emptySevisInfo(): SevisInfo {
  return {
    sevisId: "",
    programNumber: "",
    intendToStudyInUs: "",
    schoolName: "",
    courseOfStudy: "",
    schoolStreet1: "",
    schoolStreet2: "",
    schoolCity: "",
    schoolState: "",
    schoolZip: "",
  };
}

export function emptySevisSchoolFields(): Pick<
  SevisInfo,
  | "schoolName"
  | "courseOfStudy"
  | "schoolStreet1"
  | "schoolStreet2"
  | "schoolCity"
  | "schoolState"
  | "schoolZip"
> {
  return {
    schoolName: "",
    courseOfStudy: "",
    schoolStreet1: "",
    schoolStreet2: "",
    schoolCity: "",
    schoolState: "",
    schoolZip: "",
  };
}
