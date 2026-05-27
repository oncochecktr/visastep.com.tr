import { atTerm } from "@/lib/locales/austria-glossary-tr";
import { getFamilyReunificationPack } from "@/lib/visa-data/family-reunification";
import {
  AT_FAMILY_REUNIFICATION_SOURCES,
  AT_VFS_TR_URL,
} from "@/lib/visa-data/family-reunification/austria/official-sources";
import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";
import type {
  AustriaFamilyAssessmentInput,
  AustriaFamilyAssessmentResult,
  AustriaFamilyDocumentItem,
} from "./austria-family-types";

const PACK = () => getFamilyReunificationPack("at");

const DISCLAIMER_TR = `Bu değerlendirme migration.gv.at, BMEIA ve VFS resmi kaynaklarına göre hazırlanmıştır. Nihai karar eyalet oturma makamı (Landesbehörde) ve konsolosluktadır.`;

function withReason(
  doc: FamilyReunificationDoc,
  reason: string,
  overrides?: Partial<FamilyReunificationDoc>,
): AustriaFamilyDocumentItem {
  return { ...doc, ...overrides, inclusion_reason: reason };
}

function pushUnique(target: AustriaFamilyDocumentItem[], doc: AustriaFamilyDocumentItem) {
  if (target.some((d) => d.id === doc.id)) return;
  target.push(doc);
}

function spouseConditionalKey(
  status: AustriaFamilyAssessmentInput["spouse_status"],
): "spouse_is_austrian" | "spouse_has_rwr" | null {
  switch (status) {
    case "austrian_citizen":
      return "spouse_is_austrian";
    case "rwr_or_blue_card":
    case "settlement_other":
      return "spouse_has_rwr";
    default:
      return null;
  }
}

function collectDocuments(input: AustriaFamilyAssessmentInput, docs: AustriaFamilyDocumentItem[]) {
  const pack = PACK();
  if (!pack) return;

  for (const doc of pack.documents.base) {
    pushUnique(docs, withReason(doc, "Temel başvuru belgeleri"));
  }
  for (const doc of pack.documents.marriage) {
    if (doc.id === "a1_german_certificate" && input.spouse_status === "austrian_citizen") {
      continue;
    }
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
      pushUnique(docs, withReason(doc, "Avusturya'daki eşin statüsüne göre"));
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

function evaluateA1(
  input: AustriaFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  if (input.spouse_status === "austrian_citizen") {
    warnings.push(
      "Avusturya vatandaşı eş rotasında dil şartı konsolosluk notuna göre farklı olabilir — GK İstanbul listesini kontrol edin.",
    );
    return;
  }
  switch (input.a1_certificate) {
    case "no":
      warnings.push(
        "A1 Almanca sertifikası ibraz edilmemiş — Goethe Start Deutsch 1 veya ÖSD Grundstufe Deutsch 1 planlanmalıdır (migration.gv.at).",
      );
      break;
    case "yes_other_provider":
      blocking.push(
        "A1 sertifikası kabul edilen sağlayıcıdan değil (yalnızca Goethe Start Deutsch 1 veya ÖSD Grundstufe Deutsch 1).",
      );
      break;
    case "yes_but_expired":
      blocking.push("A1 sertifikası 12 aydan eski — başvuru anında geçerli olmalıdır.");
      break;
    case "yes_goethe_or_osd":
      break;
  }
}

function evaluate(
  input: AustriaFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  if (input.spouse_status === "unsure") {
    warnings.push("Eşin Avusturya'daki statüsü net değil — RWR kartı, AB Mavi Kart veya vatandaşlık kontrol edin.");
  }
  if (input.spouse_status === "eu_eea_citizen") {
    warnings.push("AB/AEA vatandaşı eş — serbest dolaşım kuralları farklı olabilir; migration.gv.at rehberini kontrol edin.");
  }
  evaluateA1(input, warnings, blocking);

  if (
    input.spouse_status === "rwr_or_blue_card" ||
    input.spouse_status === "settlement_other"
  ) {
    if (input.sponsor_income === "no") {
      blocking.push("Sponsor geliri yetersiz — asgari geçim tutarı (~1.921 EUR/ay referans) karşılanmalı.");
    } else if (input.sponsor_income === "unsure") {
      warnings.push("Gelir durumu belirsiz — son 3 ay maaş bordrosu ve iş sözleşmesi hazırlayın.");
    }
    if (input.sponsor_housing === "no") {
      blocking.push("Konut uygun değil — Avusturya'da yeterli barınma belgesi gerekir.");
    } else if (input.sponsor_housing === "unsure") {
      warnings.push("Konut şartı belirsiz — kira sözleşmesi veya tapu.");
    }
    warnings.push(`Eş birleşiminde genelde ${atTerm("rwrPlus")} hedeflenir — sponsorun ${atTerm("rwr")} veya AB Mavi Kartı geçerli olmalı.`);
  }

  if (input.children_traveling === "yes") {
    warnings.push("Çocuk evrakları konsolosluk listesinden ayrıca doğrulanmalı.");
  }
}

export function runAustriaFamilyAssessment(
  input: AustriaFamilyAssessmentInput,
): AustriaFamilyAssessmentResult {
  const pack = PACK();
  const source_urls = [
    pack?.source ?? AT_VFS_TR_URL,
    AT_VFS_TR_URL,
    ...AT_FAMILY_REUNIFICATION_SOURCES.map((s) => s.href),
  ];
  const warnings: string[] = [];
  const blocking_issues: string[] = [];
  const required_documents: AustriaFamilyDocumentItem[] = [];

  if (!pack) {
    return {
      eligibility: "blocked",
      application_channel: "embassy_vfs",
      warnings: [],
      required_documents: [],
      blocking_issues: ["Avusturya veri paketi yüklenemedi."],
      source_urls,
      disclaimer_tr: DISCLAIMER_TR,
    };
  }

  evaluate(input, warnings, blocking_issues);
  collectDocuments(input, required_documents);

  let eligibility: AustriaFamilyAssessmentResult["eligibility"] = "eligible";
  if (blocking_issues.length > 0) eligibility = "blocked";
  else if (warnings.length > 0) eligibility = "conditional";

  return {
    eligibility,
    application_channel: "embassy_vfs",
    warnings,
    required_documents,
    blocking_issues,
    source_urls: [...new Set(source_urls)],
    disclaimer_tr: DISCLAIMER_TR,
  };
}
