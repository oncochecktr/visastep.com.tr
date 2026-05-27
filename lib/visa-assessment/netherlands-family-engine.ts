import { nlTerm } from "@/lib/locales/netherlands-glossary-tr";
import { getFamilyReunificationPack } from "@/lib/visa-data/family-reunification";
import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";
import type {
  NetherlandsFamilyAssessmentInput,
  NetherlandsFamilyAssessmentResult,
  NetherlandsFamilyDocumentItem,
} from "./netherlands-family-types";

const PACK = () => getFamilyReunificationPack("nl");

const DISCLAIMER_TR =
  `Bu değerlendirme ${nlTerm("ind")} ve ${nlTerm("nww")} resmi kaynaklarına göre hazırlanmıştır; nihai karar ${nlTerm("ind")} ve büyükelçiliktedir. AB-Türkiye Ortaklık rejimi ayrı doğrulama gerektirebilir.`;

function withReason(
  doc: FamilyReunificationDoc,
  reason: string,
  overrides?: Partial<FamilyReunificationDoc>,
): NetherlandsFamilyDocumentItem {
  return { ...doc, ...overrides, inclusion_reason: reason };
}

function pushUnique(
  target: NetherlandsFamilyDocumentItem[],
  doc: NetherlandsFamilyDocumentItem,
) {
  if (!target.some((d) => d.id === doc.id)) target.push(doc);
}

function sponsorConditionalKey(
  status: NetherlandsFamilyAssessmentInput["sponsor_status"],
): keyof NonNullable<ReturnType<typeof PACK>>["documents"]["conditional"] | null {
  switch (status) {
    case "dutch_citizen":
      return "sponsor_is_dutch_citizen";
    case "residence_permit_holder":
      return "sponsor_has_residence_permit";
    case "eu_eea_citizen":
      return "sponsor_is_eu_eea";
    case "refugee_status":
      return "sponsor_is_refugee";
    default:
      return null;
  }
}

function collectStandardPartnerDocuments(
  input: NetherlandsFamilyAssessmentInput,
  docs: NetherlandsFamilyDocumentItem[],
) {
  const pack = PACK();
  if (!pack) return;

  for (const doc of pack.documents.base) {
    if (doc.id === "ind_application_fee") continue;
    pushUnique(docs, withReason(doc, `${nlTerm("ind")} — Form 9511 temel başvuru`));
  }

  if (input.relationship_type !== "married") {
    return;
  }

  for (const doc of pack.documents.marriage) {
    if (doc.id === "inburgering_a1_abroad" && input.inburgering !== "passed") continue;
    pushUnique(docs, withReason(doc, "Evli partner — Form 9511 evrak"));
  }

  const sponsorKey = sponsorConditionalKey(input.sponsor_status);
  if (sponsorKey) {
    for (const doc of pack.documents.conditional[sponsorKey] ?? []) {
      pushUnique(docs, withReason(doc, "Sponsor statüsüne göre"));
    }
  }
}

function evaluateInburgering(
  input: NetherlandsFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  switch (input.inburgering) {
    case "not_yet":
      warnings.push(
        `${nlTerm("inburgeringExam")} henüz yok — standart aile birleşimi yolunda genellikle başvuru öncesi gerekir (muafiyetler ${nlTerm("ind")} üzerinden doğrulanmalı).`,
      );
      break;
    case "unknown":
      warnings.push(
        `${nlTerm("inburgering")} durumu belirsiz — ${nlTerm("ind")} muafiyet listesini kontrol edin.`,
      );
      break;
    case "exempt":
      warnings.push(
        `${nlTerm("inburgering")} muafiyeti beyan edildi — resmi muafiyet şartlarını ${nlTerm("ind")} üzerinden doğrulayın.`,
      );
      break;
    case "passed":
      break;
  }
}

function evaluateIncome(
  input: NetherlandsFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  if (input.sponsor_status === "eu_eea_citizen") return;

  if (input.sponsor_income === "no") {
    blocking.push(
      `Sponsor geliri ${nlTerm("ind")} asgari eşiğinin altında — standart aile birleşimi yolu için gelir şartı karşılanmalıdır.`,
    );
  } else if (input.sponsor_income === "not_applicable") {
    warnings.push(
      `Gelir durumu uygulanamaz olarak işaretlendi — sponsor statüsünü ve ${nlTerm("ind")} gelir tablosunu doğrulayın.`,
    );
  }
}

function evaluateRelationship(
  input: NetherlandsFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  if (input.relationship_type === "unmarried_partner") {
    blocking.push(
      "Motor v1 yalnızca evli partner (Form 9511) yolunu destekler. Kayıtlı ortaklık / birliktelik JSON v2'de eklenecek.",
    );
  } else if (input.relationship_type === "registered_partnership") {
    warnings.push(
      "Kayıtlı ortaklık — ek formlar ve kanıt gerekebilir; resmi checklist (netherlandsworldwide.nl) ile doğrulayın.",
    );
  }
}

function resolveApplicationChannel(
  input: NetherlandsFamilyAssessmentInput,
): NetherlandsFamilyAssessmentResult["application_channel"] {
  if (input.sponsor_status === "eu_eea_citizen") return "eu_verification";
  return "embassy_mvv_then_ind";
}

export function runNetherlandsFamilyAssessment(
  input: NetherlandsFamilyAssessmentInput,
): NetherlandsFamilyAssessmentResult {
  const pack = PACK();
  const sourceUrls = [
    pack?.source ?? "https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad",
    ...(pack?.children_source ? [pack.children_source] : []),
    "https://www.netherlandsworldwide.nl/country/turkiye/tr",
  ];

  const warnings: string[] = [];
  const blocking_issues: string[] = [];
  const required_documents: NetherlandsFamilyDocumentItem[] = [];

  if (!pack) {
    return {
      eligibility: "blocked",
      application_channel: "embassy_mvv_then_ind",
      process_type: "ind_driven",
      active_route_groups: ["standard_partner"],
      warnings: [],
      required_documents: [],
      blocking_issues: ["Hollanda eş birleşimi veri paketi yüklenemedi."],
      source_urls: sourceUrls,
      disclaimer_tr: DISCLAIMER_TR,
    };
  }

  if (!pack.route_groups.includes("standard_partner")) {
    blocking_issues.push("standard_partner rotası bu pakette tanımlı değil.");
  }

  evaluateRelationship(input, warnings, blocking_issues);
  evaluateInburgering(input, warnings, blocking_issues);
  evaluateIncome(input, warnings, blocking_issues);

  if (input.sponsor_status === "eu_eea_citizen") {
    warnings.push(
      `${nlTerm("euEea")} sponsor — Verification EU Law veya ayrı süreç gerekebilir; standart Form 9511 listesi yeterli olmayabilir (route_groups: eu_law — v2).`,
    );
  }
  if (input.sponsor_status === "refugee_status") {
    warnings.push(
      `Mülteci sponsor — muafiyetler ve süre farklı olabilir; ${nlTerm("ind")} mülteci aile sayfasını doğrulayın.`,
    );
  }
  if (input.mvv_status === "unsure") {
    warnings.push(
      `${nlTerm("mvv")} gerekliliği belirsiz — pasaport uyruğu ve ikamet geçmişine göre muafiyet olabilir.`,
    );
  }
  if (input.children_traveling === "yes") {
    warnings.push(
      "Çocuk ile başvuru — JSON v1 yalnızca eş; çocuk evrakları children bloğunda v2 ile eklenecek.",
    );
  }

  collectStandardPartnerDocuments(input, required_documents);

  const application_channel = resolveApplicationChannel(input);

  let eligibility: NetherlandsFamilyAssessmentResult["eligibility"] = "eligible";
  if (blocking_issues.length > 0) eligibility = "blocked";
  else if (warnings.length > 0) eligibility = "conditional";

  return {
    eligibility,
    application_channel,
    process_type: "ind_driven",
    active_route_groups: ["standard_partner"],
    warnings,
    required_documents,
    blocking_issues,
    source_urls: sourceUrls,
    disclaimer_tr: DISCLAIMER_TR,
  };
}

export type {
  NetherlandsFamilyAssessmentInput,
  NetherlandsFamilyAssessmentResult,
  NetherlandsFamilyDocumentItem,
  NetherlandsSponsorStatus,
} from "./netherlands-family-types";
