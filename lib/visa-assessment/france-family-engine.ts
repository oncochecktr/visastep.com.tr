import { frTerm } from "@/lib/locales/france-glossary-tr";
import { getFamilyReunificationPack } from "@/lib/visa-data/family-reunification";
import {
  FR_CERFA_ONLINE_URL,
  FR_FAMILY_REUNIFICATION_SOURCES,
  FR_FRANCE_VISAS_FAMILY_URL,
} from "@/lib/visa-data/family-reunification/france/official-sources";
import type { FamilyReunificationDoc } from "@/lib/visa-data/family-reunification/types";
import type {
  FranceFamilyAssessmentInput,
  FranceFamilyAssessmentResult,
  FranceFamilyDocumentItem,
  FranceProcessStep,
} from "./france-family-types";

const PACK = () => getFamilyReunificationPack("fr");

const DISCLAIMER_TR =
  `Bu değerlendirme ${frTerm("ofii")}, Service Public ve ${frTerm("franceVisas")} resmi kaynaklarına göre hazırlanmıştır. Nihai karar valilik (préfecture) ve konsolosluktadır.`;

const PROCESS_STEPS_REGROUPEMENT: FranceProcessStep[] = [
  {
    order: 1,
    title_tr: "Fransa'daki eş — OFII başvurusu",
    body_tr: `${frTerm("cerfa")} çevrimiçi doldurulur ve ${frTerm("ofii")}'ye gönderilir. Gelir, konut ve 18 ay ikamet şartları burada incelenir.`,
  },
  {
    order: 2,
    title_tr: "Belediye ve valilik incelemesi",
    body_tr: `Belediye görüşü (~2 ay), ardından ${frTerm("prefecture")} kararı (en fazla ~6 ay). Onay yoksa ret sayılabilir.`,
  },
  {
    order: 3,
    title_tr: "Türkiye'deki eş — France-Visas vizesi",
    body_tr: `Dosya alındı belgesi veya onay sonrası ${frTerm("franceVisas")} üzerinden uzun süreli vize; konsoloslukta biyometri ve evrak.`,
  },
  {
    order: 4,
    title_tr: "Fransa'ya giriş ve VLS-TS doğrulama",
    body_tr: `${frTerm("vlsTs")} ile giriş; 3 ay içinde online doğrulama ve ${frTerm("ofii")} kaydı.`,
  },
];

const PROCESS_STEPS_FRENCH_SPOUSE: FranceProcessStep[] = [
  {
    order: 1,
    title_tr: "Fransız vatandaşı eş — farklı rota",
    body_tr: `${frTerm("regroupement")} değil; ${frTerm("viePrivee")} kapsamında doğrudan ${frTerm("franceVisas")} başvurusu.`,
  },
  {
    order: 2,
    title_tr: "Konsolosluk vize başvurusu",
    body_tr: "Evlilik, kimlik ve bağ kanıtları; harç ve randevu konsoloslukta.",
  },
  {
    order: 3,
    title_tr: "Fransa'ya giriş",
    body_tr: `${frTerm("vlsTs")} — ilk yıl oturma; sonrasında kart yenileme.`,
  },
];

function withReason(
  doc: FamilyReunificationDoc,
  reason: string,
  overrides?: Partial<FamilyReunificationDoc>,
): FranceFamilyDocumentItem {
  return { ...doc, ...overrides, inclusion_reason: reason };
}

function pushUnique(target: FranceFamilyDocumentItem[], doc: FranceFamilyDocumentItem) {
  if (target.some((d) => d.id === doc.id)) return;
  target.push(doc);
}

function spouseConditionalKey(
  status: FranceFamilyAssessmentInput["spouse_status"],
): keyof NonNullable<ReturnType<typeof PACK>>["documents"]["conditional"] | null {
  switch (status) {
    case "french_citizen":
      return "spouse_is_french_citizen";
    case "eu_eea_citizen":
      return "spouse_is_eu_eea";
    case "foreign_titre_18_months":
      return "spouse_has_titre_regroupement";
    case "refugee_status":
      return "spouse_is_refugee";
    default:
      return null;
  }
}

function resolveChannel(
  input: FranceFamilyAssessmentInput,
): FranceFamilyAssessmentResult["application_channel"] {
  if (input.spouse_status === "french_citizen") return "vie_privee_france_visas";
  if (input.spouse_status === "eu_eea_citizen") return "eu_family_route";
  return "regroupement_ofii_then_visas";
}

function collectDocuments(
  input: FranceFamilyAssessmentInput,
  docs: FranceFamilyDocumentItem[],
) {
  const pack = PACK();
  if (!pack) return;

  for (const doc of pack.documents.base) {
    if (doc.id === "visa_fee") continue;
    pushUnique(docs, withReason(doc, "Türkiye'deki eş — vize aşaması"));
  }

  for (const doc of pack.documents.marriage) {
    pushUnique(docs, withReason(doc, "Evlilik ve kimlik"));
  }

  if (input.marriage_status === "previous_marriage_exists") {
    for (const doc of pack.documents.conditional.previous_marriage_or_death ?? []) {
      pushUnique(docs, withReason(doc, "Önceki evlilik / boşanma"));
    }
  }

  const spouseKey = spouseConditionalKey(input.spouse_status);
  if (spouseKey) {
    for (const doc of pack.documents.conditional[spouseKey] ?? []) {
      pushUnique(docs, withReason(doc, "Fransa'daki eşin statüsüne göre"));
    }
  }
}

function evaluate(input: FranceFamilyAssessmentInput, warnings: string[], blocking: string[]) {
  if (input.spouse_status === "unsure") {
    warnings.push("Eşin Fransa'daki statüsü net değil — Fransız vatandaşı mı, AB vatandaşı mı, yoksa oturma belgeli yabancı mı belirleyin.");
  }

  if (input.spouse_status === "french_citizen") {
    warnings.push(
      `${frTerm("viePrivee")} yolu: ${frTerm("cerfa")} / ${frTerm("regroupement")} değil; doğrudan ${frTerm("franceVisas")}.`,
    );
  }

  if (input.spouse_status === "eu_eea_citizen") {
    warnings.push(
      `${frTerm("regroupement")} yerine AB aile üyesi direktifi rotası geçerli olabilir — préfecture rehberini kontrol edin.`,
    );
  }

  if (
    input.spouse_status === "foreign_titre_18_months" ||
    input.spouse_status === "refugee_status"
  ) {
    if (input.sponsor_residence_18_months === "no") {
      blocking.push(
        `Regroupement familial için eşin Fransa'da en az 18 ay düzenli ikamet şartı — ${frTerm("ofii")} şartnamesinden doğrulayın.`,
      );
    } else if (input.sponsor_residence_18_months === "unsure") {
      warnings.push("18 ay ikamet şartı belirsiz — eşin oturma geçmişini OFII kriterlerine göre kontrol edin.");
    }

    if (input.sponsor_income === "no") {
      blocking.push(
        `Sponsor geliri yetersiz — ${frTerm("smic")} üzeri istikrarlı gelir şartı.`,
      );
    } else if (input.sponsor_income === "unsure") {
      warnings.push(`Gelir durumu belirsiz — son 12 ay belgeleri ve ${frTerm("smic")} eşiği.`);
    }

    if (input.sponsor_housing === "no") {
      blocking.push("Konut uygun değil — aile boyutuna uygun barınma belgesi gerekir.");
    } else if (input.sponsor_housing === "unsure") {
      warnings.push("Konut şartı belirsiz — kira sözleşmesi veya mülkiyet belgesi hazırlayın.");
    }
  }

  if (input.children_traveling === "yes") {
    warnings.push("Çocuk ile başvuru — v1 evli eş odaklı; çocuk evrakları konsolosluk listesinden ayrıca doğrulanmalı.");
  }
}

export function runFranceFamilyAssessment(
  input: FranceFamilyAssessmentInput,
): FranceFamilyAssessmentResult {
  const pack = PACK();
  const source_urls = [
    pack?.source ?? "https://www.service-public.gouv.fr/particuliers/vosdroits/F11166",
    FR_CERFA_ONLINE_URL,
    FR_FRANCE_VISAS_FAMILY_URL,
    ...FR_FAMILY_REUNIFICATION_SOURCES.map((s) => s.href),
  ];

  const warnings: string[] = [];
  const blocking_issues: string[] = [];
  const required_documents: FranceFamilyDocumentItem[] = [];

  if (!pack) {
    return {
      eligibility: "blocked",
      application_channel: "regroupement_ofii_then_visas",
      process_type: "ofii_driven",
      active_route_groups: ["standard_partner"],
      process_steps: PROCESS_STEPS_REGROUPEMENT,
      warnings: [],
      required_documents: [],
      blocking_issues: ["Fransa eş birleşimi veri paketi yüklenemedi."],
      source_urls,
      disclaimer_tr: DISCLAIMER_TR,
    };
  }

  evaluate(input, warnings, blocking_issues);
  collectDocuments(input, required_documents);

  const application_channel = resolveChannel(input);
  const process_steps =
    application_channel === "vie_privee_france_visas"
      ? PROCESS_STEPS_FRENCH_SPOUSE
      : PROCESS_STEPS_REGROUPEMENT;

  let eligibility: FranceFamilyAssessmentResult["eligibility"] = "eligible";
  if (blocking_issues.length > 0) eligibility = "blocked";
  else if (warnings.length > 0) eligibility = "conditional";

  return {
    eligibility,
    application_channel,
    process_type: "ofii_driven",
    active_route_groups: ["standard_partner"],
    process_steps,
    warnings,
    required_documents,
    blocking_issues,
    source_urls: [...new Set(source_urls)],
    disclaimer_tr: DISCLAIMER_TR,
  };
}
