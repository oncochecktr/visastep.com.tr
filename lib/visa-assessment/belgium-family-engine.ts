import { beTerm } from "@/lib/locales/belgium-glossary-tr";
import { getFamilyReunificationPack } from "@/lib/visa-data/family-reunification";
import {
  BE_FAMILY_REUNIFICATION_SOURCES,
  BE_VFS_TR_URL,
  BE_VOW_URL,
} from "@/lib/visa-data/family-reunification/belgium/official-sources";
import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";
import type {
  BelgiumFamilyAssessmentInput,
  BelgiumFamilyAssessmentResult,
  BelgiumFamilyDocumentItem,
} from "./belgium-family-types";

const PACK = () => getFamilyReunificationPack("be");

const DISCLAIMER_TR = `Bu değerlendirme ${beTerm("ibz")}, ${beTerm("vow")} ve ${beTerm("vfs")} resmi kaynaklarına göre hazırlanmıştır. Nihai karar konsolosluk ve Göç Dairesi'ndedir.`;

function withReason(
  doc: FamilyReunificationDoc,
  reason: string,
  overrides?: Partial<FamilyReunificationDoc>,
): BelgiumFamilyDocumentItem {
  return { ...doc, ...overrides, inclusion_reason: reason };
}

function pushUnique(target: BelgiumFamilyDocumentItem[], doc: BelgiumFamilyDocumentItem) {
  if (target.some((d) => d.id === doc.id)) return;
  target.push(doc);
}

function spouseConditionalKey(
  status: BelgiumFamilyAssessmentInput["spouse_status"],
): keyof NonNullable<ReturnType<typeof PACK>>["documents"]["conditional"] | null {
  switch (status) {
    case "belgian_citizen":
      return "spouse_is_belgian";
    case "foreign_residence":
    case "refugee_status":
      return "spouse_has_residence";
    case "eu_eea_citizen":
      return "spouse_has_residence";
    default:
      return null;
  }
}

function collectDocuments(input: BelgiumFamilyAssessmentInput, docs: BelgiumFamilyDocumentItem[]) {
  const pack = PACK();
  if (!pack) return;

  for (const doc of pack.documents.base) {
    pushUnique(docs, withReason(doc, "Temel başvuru belgeleri"));
  }
  for (const doc of pack.documents.marriage) {
    pushUnique(docs, withReason(doc, "Eş birleşimi — zorunlu"));
  }
  if (input.marriage_status === "previous_marriage_exists") {
    for (const doc of pack.documents.conditional.previous_marriage_or_death ?? []) {
      pushUnique(docs, withReason(doc, "Önceki evlilik / boşanma"));
    }
  }
  const key = spouseConditionalKey(input.spouse_status);
  if (key) {
    for (const doc of pack.documents.conditional[key] ?? []) {
      pushUnique(docs, withReason(doc, "Belçika'daki eşin statüsüne göre"));
    }
  }
  if (input.children_traveling === "yes") {
    for (const doc of pack.documents.children.base) {
      pushUnique(docs, withReason(doc, "Çocuk ile birlikte"));
    }
    if (input.sole_custody === "yes") {
      for (const doc of pack.documents.children.conditional.sole_custody ?? []) {
        pushUnique(docs, withReason(doc, "Tek taraflı velayet"));
      }
    }
  }
}

function evaluate(
  input: BelgiumFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  if (input.spouse_status === "unsure") {
    warnings.push("Eşin Belçika'daki statüsü net değil — Belçikalı vatandaş mı, oturma belgeli mi kontrol edin.");
  }
  if (input.spouse_status === "eu_eea_citizen") {
    warnings.push("AB vatandaşı eş — aile birleşimi direktifi rotası farklı olabilir; IBZ rehberini kontrol edin.");
  }
  if (
    input.spouse_status === "foreign_residence" ||
    input.spouse_status === "refugee_status"
  ) {
    if (input.sponsor_income === "no") {
      blocking.push("Sponsor geliri yetersiz — IBZ asgari gelir eşiği (yaklaşık 2.323 EUR net/ay).");
    } else if (input.sponsor_income === "unsure") {
      warnings.push("Gelir durumu belirsiz — son 12 ay belgeleri hazırlayın.");
    }
    if (input.sponsor_housing === "no") {
      blocking.push("Konut uygun değil — aile için yeterli barınma belgesi gerekir.");
    } else if (input.sponsor_housing === "unsure") {
      warnings.push("Konut şartı belirsiz — kira veya mülkiyet belgesi.");
    }
  }
  if (input.children_traveling === "yes") {
    warnings.push("Çocuk evrakları konsolosluk listesinden ayrıca doğrulanmalı.");
  }
}

export function runBelgiumFamilyAssessment(
  input: BelgiumFamilyAssessmentInput,
): BelgiumFamilyAssessmentResult {
  const pack = PACK();
  const source_urls = [
    pack?.source ?? BE_VOW_URL,
    BE_VOW_URL,
    BE_VFS_TR_URL,
    ...BE_FAMILY_REUNIFICATION_SOURCES.map((s) => s.href),
  ];
  const warnings: string[] = [];
  const blocking_issues: string[] = [];
  const required_documents: BelgiumFamilyDocumentItem[] = [];

  if (!pack) {
    return {
      eligibility: "blocked",
      application_channel: "visa_on_web_vfs",
      warnings: [],
      required_documents: [],
      blocking_issues: ["Belçika veri paketi yüklenemedi."],
      source_urls,
      disclaimer_tr: DISCLAIMER_TR,
    };
  }

  evaluate(input, warnings, blocking_issues);
  collectDocuments(input, required_documents);

  let eligibility: BelgiumFamilyAssessmentResult["eligibility"] = "eligible";
  if (blocking_issues.length > 0) eligibility = "blocked";
  else if (warnings.length > 0) eligibility = "conditional";

  return {
    eligibility,
    application_channel: "visa_on_web_vfs",
    warnings,
    required_documents,
    blocking_issues,
    source_urls: [...new Set(source_urls)],
    disclaimer_tr: DISCLAIMER_TR,
  };
}
