import { chTerm } from "@/lib/locales/switzerland-glossary-tr";
import { getFamilyReunificationPack } from "@/lib/visa-data/family-reunification";
import {
  CH_FAMILY_REUNIFICATION_SOURCES,
  CH_VFS_TR_URL,
} from "@/lib/visa-data/family-reunification/switzerland/official-sources";
import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";
import type {
  SwitzerlandFamilyAssessmentInput,
  SwitzerlandFamilyAssessmentResult,
  SwitzerlandFamilyDocumentItem,
} from "./switzerland-family-types";

const PACK = () => getFamilyReunificationPack("ch");

const DISCLAIMER_TR = `Bu değerlendirme ${chTerm("sem")}, ${chTerm("eda")} ve VFS resmi kaynaklarına göre hazırlanmıştır. Nihai karar kanton göç makamı ve konsolosluktadır.`;

function withReason(
  doc: FamilyReunificationDoc,
  reason: string,
  overrides?: Partial<FamilyReunificationDoc>,
): SwitzerlandFamilyDocumentItem {
  return { ...doc, ...overrides, inclusion_reason: reason };
}

function pushUnique(target: SwitzerlandFamilyDocumentItem[], doc: SwitzerlandFamilyDocumentItem) {
  if (target.some((d) => d.id === doc.id)) return;
  target.push(doc);
}

function spouseConditionalKey(
  status: SwitzerlandFamilyAssessmentInput["spouse_status"],
): "spouse_is_swiss" | "spouse_has_permit_bc" | null {
  switch (status) {
    case "swiss_citizen":
      return "spouse_is_swiss";
    case "permit_b_c":
      return "spouse_has_permit_bc";
    default:
      return null;
  }
}

function needsLanguageProof(status: SwitzerlandFamilyAssessmentInput["spouse_status"]) {
  return status === "permit_b_c";
}

function collectDocuments(
  input: SwitzerlandFamilyAssessmentInput,
  docs: SwitzerlandFamilyDocumentItem[],
) {
  const pack = PACK();
  if (!pack) return;

  for (const doc of pack.documents.base) {
    pushUnique(docs, withReason(doc, "Temel başvuru belgeleri"));
  }
  for (const doc of pack.documents.marriage) {
    if (doc.id === "language_a1_or_course" && !needsLanguageProof(input.spouse_status)) {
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
      pushUnique(docs, withReason(doc, "İsviçre'deki eşin statüsüne göre"));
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

function evaluateLanguage(
  input: SwitzerlandFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  if (!needsLanguageProof(input.spouse_status)) {
    if (input.spouse_status === "swiss_citizen") {
      warnings.push(
        "İsviçre vatandaşı eş — giriş için dil şartı genelde aranmaz (SEM / kanton rehberi).",
      );
    }
    return;
  }
  switch (input.language_status) {
    case "no":
      warnings.push(
        "Kanton dilinde A1 veya onaylı dil kursu kaydı gerekir — SEM 2019 sonrası B/C izinli sponsorun eşi için.",
      );
      break;
    case "course_enrolled":
      warnings.push(
        "Dil kursu kaydı ilk izin için kabul edilebilir; izin yenilemede A1 sertifikası zorunlu olabilir.",
      );
      break;
    case "yes_but_expired":
      blocking.push("Dil belgesi geçersiz veya yetersiz — güncel A1 sertifikası veya kurs kaydı gerekir.");
      break;
    case "yes_a1_certificate":
      break;
  }
}

function evaluate(
  input: SwitzerlandFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  if (input.spouse_status === "unsure") {
    warnings.push("Eşin İsviçre'deki statüsü net değil — B/C izni, İsviçre vatandaşlığı veya AB statüsü kontrol edin.");
  }
  if (input.spouse_status === "permit_l") {
    blocking.push(
      `${chTerm("permitL")} ile aile birleşimi genelde mümkün değil veya çok kısıtlı — sponsorun B/C iznine geçişi veya SEM danışmanlığı gerekir.`,
    );
  }
  if (input.spouse_status === "eu_eea_citizen") {
    warnings.push("AB/AEA vatandaşı eş — Anlaşma serbest dolaşım kuralları farklıdır; SEM AB rehberini kontrol edin.");
  }
  evaluateLanguage(input, warnings, blocking);

  if (input.spouse_status === "permit_b_c") {
    if (input.sponsor_income === "no") {
      blocking.push("Sponsor sosyal yardıma bağımlı veya gelir yetersiz — aile birleşimi reddedilebilir.");
    } else if (input.sponsor_income === "unsure") {
      warnings.push("Gelir durumu belirsiz — iş sözleşmesi ve son maaş bordroları hazırlayın.");
    }
    if (input.sponsor_housing === "no") {
      blocking.push("Konut uygun değil — yeterli oda sayısı ve barınma belgesi gerekir.");
    } else if (input.sponsor_housing === "unsure") {
      warnings.push("Konut şartı belirsiz — kira sözleşmesi veya tapu, oda sayısı kuralı.");
    }
    warnings.push(
      `Eş genelde ${chTerm("permitB")} alır — sponsorun geçerli ${chTerm("permitB")} veya ${chTerm("permitC")} olmalı.`,
    );
  }

  if (input.children_traveling === "yes") {
    warnings.push("12 yaş üstü çocuklar için 12 ay içinde başvuru kuralı — SEM SSS'ten doğrulayın.");
  }
}

export function runSwitzerlandFamilyAssessment(
  input: SwitzerlandFamilyAssessmentInput,
): SwitzerlandFamilyAssessmentResult {
  const pack = PACK();
  const source_urls = [
    pack?.source ?? CH_VFS_TR_URL,
    CH_VFS_TR_URL,
    ...CH_FAMILY_REUNIFICATION_SOURCES.map((s) => s.href),
  ];
  const warnings: string[] = [];
  const blocking_issues: string[] = [];
  const required_documents: SwitzerlandFamilyDocumentItem[] = [];

  if (!pack) {
    return {
      eligibility: "blocked",
      application_channel: "embassy_vfs",
      warnings: [],
      required_documents: [],
      blocking_issues: ["İsviçre veri paketi yüklenemedi."],
      source_urls,
      disclaimer_tr: DISCLAIMER_TR,
    };
  }

  evaluate(input, warnings, blocking_issues);
  collectDocuments(input, required_documents);

  let eligibility: SwitzerlandFamilyAssessmentResult["eligibility"] = "eligible";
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
