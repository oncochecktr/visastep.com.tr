/** Ülke bazlı evli eş birleşimi yol haritası — her ülke kendi dosyasında */

export type RoadmapIconId =
  | "check"
  | "document"
  | "post"
  | "wait"
  | "forward"
  | "web"
  | "list"
  | "consulate"
  | "travel"
  | "validate"
  | "study"
  | "folder"
  | "calendar"
  | "reference";

export type RoadmapActor = "sponsor_abroad" | "applicant_tr" | "after_arrival";

export type RoadmapStepLink = {
  href: string;
  label: string;
  external?: boolean;
};

export type RoadmapStep = {
  id: string;
  order: number;
  icon: RoadmapIconId;
  /** Kim yapar — kısa etiket */
  actorLabel: string;
  actor: RoadmapActor;
  /** Görsel kutu — şu an ne yapmalıyım */
  headline: string;
  /** Altında uzun açıklama */
  detail: string;
  visastepLink?: RoadmapStepLink;
  officialLink?: RoadmapStepLink;
};

export type CountryRoadmap = {
  countryCode: string;
  countryName: string;
  title: string;
  subtitle: string;
  storageKey: string;
  assessmentHref: string;
  steps: RoadmapStep[];
};
