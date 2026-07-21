import { uzunDonemTestPath, uzunDonemWorkPermitRoadmapPath } from "@/lib/assessment/navigation";
import type { FeeCountryCatalog } from "@/lib/fees/countries";
import type { HomeCopy } from "@/lib/locales/home";
import { WORK_PERMIT_DETAILED_FEE_IDS } from "@/lib/work-permit/registry";

export type WorkPermitCopy = HomeCopy["workPermit"];

const CODE_TO_SLUG = {
  us: "abd",
  es: "ispanya",
  cz: "cekya",
  pl: "polonya",
  it: "italya",
  pt: "portekiz",
  no: "norvec",
  dk: "danimarka",
  se: "isvec",
  fi: "finlandiya",
  is: "izlanda",
  hu: "macaristan",
  gr: "yunanistan",
  hr: "hirvatistan",
  sk: "slovakya",
  si: "slovenya",
  ee: "estonya",
  lv: "letonya",
  lt: "litvanya",
  mt: "malta",
  lu: "luksemburg",
  mk: "kuzey-makedonya",
  de: "almanya",
  nl: "hollanda",
  fr: "fransa",
  be: "belcika",
  at: "avusturya",
  ch: "isvicre",
} as const;

export type WorkPermitMetricId =
  | "permitType"
  | "processingTime"
  | "employer"
  | "qualifications"
  | "language"
  | "channel";

export type WorkPermitMetric = {
  id: WorkPermitMetricId;
  value: string;
  soon?: boolean;
};

export type WorkPermitCountryView = {
  /** Harç listesi id */
  id: string;
  label: string;
  hasPreviewData: boolean;
  statusBadge?: string;
  metrics: WorkPermitMetric[];
  suitabilityBody: string;
  suitabilityDisclaimer?: string;
  suitabilityButton: string;
  secondaryButton?: string;
  testHref: string;
  secondaryHref?: string;
  testComingSoon: boolean;
  flowSteps: readonly string[];
  miniChecklist: readonly string[];
};

function interpolate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? `{${key}}`);
}

function buildMetrics(
  values: Record<WorkPermitMetricId, string>,
  soonFlags: Partial<Record<WorkPermitMetricId, boolean>>,
): WorkPermitMetric[] {
  const order: WorkPermitMetricId[] = [
    "permitType",
    "processingTime",
    "employer",
    "qualifications",
    "language",
    "channel",
  ];
  return order.map((id) => ({
    id,
    value: values[id],
    soon: soonFlags[id],
  }));
}

function buildStubMetrics(copy: WorkPermitCopy): WorkPermitMetric[] {
  const placeholder = copy.metricPlaceholder;
  return buildMetrics(
    {
      permitType: placeholder,
      processingTime: placeholder,
      employer: placeholder,
      qualifications: placeholder,
      language: placeholder,
      channel: placeholder,
    },
    {
      permitType: true,
      processingTime: true,
      employer: true,
      qualifications: true,
      language: true,
      channel: true,
    },
  );
}

type DetailedCountryEntry = WorkPermitCopy["countries"][number];

function buildPreviewView(
  feeId: string,
  detailed: DetailedCountryEntry,
  copy: WorkPermitCopy,
): WorkPermitCountryView {
  const slug = CODE_TO_SLUG[detailed.code as keyof typeof CODE_TO_SLUG];

  return {
    id: feeId,
    label: detailed.label,
    hasPreviewData: true,
    statusBadge: detailed.statusBadge,
    metrics: buildMetrics(
      {
        permitType: detailed.permitType,
        processingTime: detailed.processingTime,
        employer: detailed.employerRequirement,
        qualifications: detailed.qualificationRequirement,
        language: detailed.languageRequirement,
        channel: detailed.applicationChannel,
      },
      { processingTime: true },
    ),
    suitabilityBody: detailed.suitabilityBody,
    suitabilityDisclaimer: detailed.suitabilityDisclaimer,
    suitabilityButton: detailed.suitabilityButton,
    testHref: slug ? uzunDonemTestPath(slug, "calisma-izni") : copy.hubHref,
    secondaryHref: slug ? uzunDonemWorkPermitRoadmapPath(slug) : copy.hubHref,
    secondaryButton: copy.roadmapButton,
    testComingSoon: true,
    flowSteps: detailed.flowSteps ?? copy.flowSteps,
    miniChecklist: copy.miniChecklist,
  };
}

function buildStubView(feeId: string, label: string, copy: WorkPermitCopy): WorkPermitCountryView {
  const vars = { country: label };

  return {
    id: feeId,
    label,
    hasPreviewData: false,
    statusBadge: copy.stubBadge,
    metrics: buildStubMetrics(copy),
    suitabilityBody: interpolate(copy.stubSuitabilityBody, vars),
    suitabilityDisclaimer: copy.stubDisclaimer,
    suitabilityButton: interpolate(copy.stubSuitabilityButton, vars),
    testHref: copy.hubHref,
    secondaryHref: copy.hubHref,
    secondaryButton: copy.hubButton,
    testComingSoon: true,
    flowSteps: copy.stubFlowSteps,
    miniChecklist: copy.miniChecklist,
  };
}

export function buildWorkPermitCountryView(
  feeId: string,
  copy: WorkPermitCopy,
  catalog: FeeCountryCatalog,
): WorkPermitCountryView | undefined {
  const feeCountry =
    feeId === catalog.us.id ? catalog.us : catalog.schengen.find((c) => c.id === feeId);

  if (!feeCountry) return undefined;

  const detailedCode = WORK_PERMIT_DETAILED_FEE_IDS[feeId];
  if (detailedCode) {
    const detailed = copy.countries.find((c) => c.code === detailedCode);
    if (detailed) return buildPreviewView(feeId, detailed, copy);
  }

  return buildStubView(feeId, feeCountry.label, copy);
}
