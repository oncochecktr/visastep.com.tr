import { getFamilyReunificationPack } from "@/lib/visa-data/family-reunification";
import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";
import type {
  GermanyFamilyAssessmentInput,
  GermanyFamilyAssessmentResult,
  GermanyFamilyDocumentItem,
} from "./germany-family-types";

const PACK = () => getFamilyReunificationPack("de");

const DISCLAIMER_TR =
  "Bu değerlendirme tahmine dayanmaz; yalnızca Alman Dışişleri Bakanlığı Türkiye temsilciliğinin yayımladığı resmi bilgi notlarına göre hazırlanmıştır. Nihai karar yetkili makamdadır.";

function withReason(
  doc: FamilyReunificationDoc,
  reason: string,
  overrides?: Partial<FamilyReunificationDoc>,
): GermanyFamilyDocumentItem {
  return { ...doc, ...overrides, inclusion_reason: reason };
}

function pushUnique(
  target: GermanyFamilyDocumentItem[],
  doc: GermanyFamilyDocumentItem,
) {
  if (!target.some((d) => d.id === doc.id)) target.push(doc);
}

function spouseConditionalKey(
  status: GermanyFamilyAssessmentInput["spouse_status"],
): keyof NonNullable<ReturnType<typeof PACK>>["documents"]["conditional"] | null {
  switch (status) {
    case "german_citizen":
      return "spouse_is_german";
    case "turkish_national_residence_permit":
      return "spouse_is_turkish_national";
    case "foreign_national_residence_permit":
    case "eu_eea_citizen":
      return "spouse_is_foreign_national";
    case "refugee_status":
      return "spouse_is_refugee";
    default:
      return null;
  }
}

function collectSpouseDocuments(
  input: GermanyFamilyAssessmentInput,
  docs: GermanyFamilyDocumentItem[],
) {
  const pack = PACK();
  if (!pack) return;

  for (const doc of pack.documents.base) {
    if (doc.id === "visa_fee") continue;
    pushUnique(docs, withReason(doc, "Temel başvuru belgeleri"));
  }

  for (const doc of pack.documents.marriage) {
    if (doc.id === "a1_german_language_certificate") continue;
    pushUnique(docs, withReason(doc, "Eş birleşimi — zorunlu evrak"));
  }

  if (input.marriage_status === "previous_marriage_exists") {
    for (const doc of pack.documents.conditional.previous_marriage_or_death ?? []) {
      pushUnique(docs, withReason(doc, "Önceki evlilik / boşanma veya vefat"));
    }
  }

  const spouseKey = spouseConditionalKey(input.spouse_status);
  if (spouseKey) {
    for (const doc of pack.documents.conditional[spouseKey] ?? []) {
      pushUnique(docs, withReason(doc, "Almanya'daki eşin statüsüne göre"));
    }
  }

  const a1 = pack.documents.marriage.find((d) => d.id === "a1_german_language_certificate");
  if (a1 && input.a1_certificate === "yes_goethe_or_osd") {
    pushUnique(docs, withReason(a1, "Geçerli A1 sertifikası (Goethe / ÖSD)"));
  }
}

function collectChildrenDocuments(
  input: GermanyFamilyAssessmentInput,
  docs: GermanyFamilyDocumentItem[],
  warnings: string[],
) {
  if (input.children_traveling !== "yes") return;

  const pack = PACK();
  if (!pack) return;

  for (const doc of pack.documents.children.base) {
    pushUnique(docs, withReason(doc, "Çocuk ile birlikte seyahat — temel"));
  }

  if (input.sole_custody === "yes") {
    for (const doc of pack.documents.children.conditional.parents_divorced ?? []) {
      pushUnique(
        docs,
        withReason(doc, "Tek velayet / boşanma durumu", { required: true }),
      );
    }
  } else if (input.sole_custody === "no") {
    for (const doc of pack.documents.children.conditional.parent_remaining_in_turkey ?? []) {
      pushUnique(
        docs,
        withReason(doc, "Diğer ebeveyn Türkiye'de — muvafakatname", { required: true }),
      );
    }
  }

  const conditionalNotes: { key: keyof typeof pack.documents.children.conditional; label: string }[] =
    [
      { key: "parents_divorced", label: "Anne baba boşanmışsa" },
      { key: "parent_deceased", label: "Ebeveyn vefatı varsa" },
      { key: "parent_remaining_in_turkey", label: "Türkiye'de kalan ebeveyn varsa" },
      { key: "parent_is_refugee", label: "Ebeveyn mülteci statüsündeyse" },
      { key: "child_age_16_18_independent", label: "16–18 yaş bağımsız başvuru" },
    ];

  for (const { key, label } of conditionalNotes) {
    const list = pack.documents.children.conditional[key];
    if (!list?.length) continue;
    const already = list.some((d) => docs.some((x) => x.id === d.id));
    if (!already) {
      warnings.push(`Duruma göre gerekebilir (${label}): ${list.map((d) => d.title_tr).join("; ")}`);
    }
  }
}

function resolveApplicationChannel(
  input: GermanyFamilyAssessmentInput,
): GermanyFamilyAssessmentResult["application_channel"] {
  if (
    input.spouse_status === "refugee_status" ||
    input.spouse_status === "eu_eea_citizen"
  ) {
    return "idata";
  }
  return "digital.diplo.de";
}

function evaluateA1(
  input: GermanyFamilyAssessmentInput,
  warnings: string[],
  blocking: string[],
) {
  switch (input.a1_certificate) {
    case "no":
      warnings.push(
        "A1 Almanca sertifikası ibraz edilmemiş — başvuru öncesi Goethe Start Deutsch 1 veya ÖSD Grundstufe Deutsch 1 planlanmalıdır (resmi şart).",
      );
      break;
    case "yes_other_provider":
      blocking.push(
        "A1 sertifikası kabul edilen sağlayıcıdan değil (yalnızca Goethe Start Deutsch 1 veya ÖSD Grundstufe Deutsch 1 — tuerkei.diplo.de).",
      );
      break;
    case "yes_but_expired":
      blocking.push(
        "A1 sertifikası 12 aydan eski — başvuru anında geçerli olmalıdır (resmi bilgi notu).",
      );
      break;
    case "yes_goethe_or_osd":
      break;
  }
}

export function runGermanyFamilyAssessment(
  input: GermanyFamilyAssessmentInput,
): GermanyFamilyAssessmentResult {
  const pack = PACK();
  const sourceUrls = [
    pack?.source ?? "https://tuerkei.diplo.de/tr-tr/service/05-visaeinreise/2769600-2769600",
    ...(pack?.children_source ? [pack.children_source] : []),
  ];

  const warnings: string[] = [];
  const blocking_issues: string[] = [];
  const required_documents: GermanyFamilyDocumentItem[] = [];

  if (!pack) {
    return {
      eligibility: "blocked",
      application_channel: "digital.diplo.de",
      warnings: [],
      required_documents: [],
      blocking_issues: ["Almanya eş birleşimi veri paketi yüklenemedi."],
      source_urls: sourceUrls,
      disclaimer_tr: DISCLAIMER_TR,
    };
  }

  evaluateA1(input, warnings, blocking_issues);
  collectSpouseDocuments(input, required_documents);
  collectChildrenDocuments(input, required_documents, warnings);

  const application_channel = resolveApplicationChannel(input);

  if (input.spouse_status === "refugee_status") {
    warnings.push(
      "Mülteci statüsündeki eş için başvuru kanalı genellikle iDATA üzerinden randevu ile ilerler (resmi süreç).",
    );
  }
  if (input.spouse_status === "eu_eea_citizen") {
    warnings.push(
      "AB/AEA vatandaşı eş yanına aile birleşiminde başvuru kanalı iDATA olarak işaretlenmiştir — randevu sürecini kontrol edin.",
    );
  }

  if (input.children_traveling === "yes" && input.sole_custody === "not_applicable") {
    warnings.push(
      "Çocuk velayet durumu belirsiz — velayet kararı veya muvafakatname ihtiyacını konsolosluk ön kontrolünde netleştirin.",
    );
  }

  let eligibility: GermanyFamilyAssessmentResult["eligibility"] = "eligible";
  if (blocking_issues.length > 0) {
    eligibility = "blocked";
  } else if (warnings.length > 0) {
    eligibility = "conditional";
  }

  return {
    eligibility,
    application_channel,
    warnings,
    required_documents,
    blocking_issues,
    source_urls: sourceUrls,
    disclaimer_tr: DISCLAIMER_TR,
  };
}

export type {
  GermanyFamilyAssessmentInput,
  GermanyFamilyAssessmentResult,
  GermanyFamilyDocumentItem,
  GermanySpouseStatus,
} from "./germany-family-types";
