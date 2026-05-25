/**
 * US form + export pipeline smoke test.
 * Run: npm run test:form
 */
import assert from "node:assert/strict";
import { emptyApplicationForm } from "../lib/application-form/defaults";
import { buildApplicationExport } from "../lib/application-form/export";
import { parseSummaryHtml } from "../lib/application-form/parse-summary-html";
import { buildSummaryHtml } from "../lib/application-form/summary-html";
import { buildFormValidationMeta } from "../lib/application-form/export-validation";
import { sanitizeApplicantForExport } from "../lib/application-form/sanitize-export";
import type { ApplicationFormData } from "../lib/application-form/types";

function assertNoEmptyObjectArrays(json: string, label: string): void {
  assert.ok(!json.includes("{}"), `${label}: boş obje dizisi kalmamalı`);
}

function minimalUsFixture(): ApplicationFormData {
  const base = emptyApplicationForm();
  return {
    ...base,
    personal: {
      ...base.personal,
      visaApplicationLocation: "istanbul",
      firstName: "Test",
      lastName: "User",
      fullNameNativeAlphabet: "Test User",
      gender: "male",
      maritalStatus: "single",
      birthDate: "01/01/1990",
      birthPlace: "Istanbul",
      birthCountry: "Turkey",
      nationality: "Turkey",
      hasOtherNationality: "no",
      permanentResidentElsewhere: "no",
      nationalIdNumber: "12345678901",
    },
    profession: {
      ...base.profession,
      presentOccupation: "RT",
      previouslyEmployed: "no",
      attendedSecondaryPlus: "no",
      languages: [{ name: "Turkish" }],
      traveledLastFiveYears: "no",
      belongedToOrganization: "no",
      specializedSkills: "no",
      servedInMilitary: "no",
      paramilitaryInvolvement: "no",
    },
    securityBackground: Object.fromEntries(
      Object.keys(base.securityBackground).map((k) => [
        k,
        k.endsWith("Explain") ? "" : "no",
      ]),
    ) as ApplicationFormData["securityBackground"],
  };
}

console.log("VisaStep form pipeline check\n");

// 1 — US export omits Schengen education
const emptyUs = buildApplicationExport(emptyApplicationForm(), "tr", null, "us");
assert.equal("education" in emptyUs.applicant, false, "US export: education olmamalı");
assert.equal(emptyUs.meta.exportSchema, 2, "exportSchema 2 olmalı");
assert.ok(emptyUs.meta.validation, "validation meta olmalı");
console.log("✓ US export Schengen alanlarını atıyor");

// 2 — Boş employer şablonu export’ta yok
const emptyJson = JSON.stringify(emptyUs.applicant);
assertNoEmptyObjectArrays(emptyJson, "boş US export");
console.log("✓ Boş `{}` dizgi elemanı yok");

// 3 — previouslyEmployed: no → previousEmployers yok
const sanitized = sanitizeApplicantForExport(minimalUsFixture(), "us");
assert.equal("previousEmployers" in (sanitized.profession as object), false);
console.log("✓ previouslyEmployed=no → previousEmployers export edilmiyor");

// 4 — Validation meta
const meta = buildFormValidationMeta(minimalUsFixture(), "us");
assert.ok(meta.completionPercent >= 0 && meta.completionPercent <= 100);
assert.ok(Array.isArray(meta.warnings));
console.log(`✓ Validation meta (${meta.completionPercent}%, ${meta.stepsComplete}/${meta.stepsTotal} adım)`);

// 5 — Tutarlılık uyarısı (bekar + eski eş)
const inconsistent = minimalUsFixture();
inconsistent.family.numberOfFormerSpouses = "1";
const warnMeta = buildFormValidationMeta(inconsistent, "us");
assert.ok(warnMeta.warnings.includes("formerSpouseWhileSingle"));
console.log("✓ Tutarlılık uyarısı (bekar + eski eş) tetikleniyor");

// 6 — Dolu fixture export boyutu
const fullExport = buildApplicationExport(minimalUsFixture(), "tr", null, "us");
const fullJson = JSON.stringify(fullExport);
assert.ok(fullJson.includes('"exportSchema":2') || fullJson.includes('"exportSchema": 2'));
assert.ok(fullJson.includes('"validation"'));
console.log("✓ Dolu fixture export schema + validation");

// 7 — Özet HTML içinden export geri okunur
const summaryLabels = {
  documentTitle: "Özet",
  flowUs: "ABD",
  flowSchengen: "Schengen",
  flowGeneral: "Genel",
  exportedAt: "Tarih",
  reference: "Ref",
  visaPurpose: "Vize",
  completion: "Tamamlanma",
  sections: { personal: "Kişisel" },
  fieldLabels: { firstName: "Ad", lastName: "Soyad" },
};
const html = buildSummaryHtml(fullExport, summaryLabels, "test-roundtrip-id");
const fromHtml = parseSummaryHtml(html);
assert.ok(fromHtml, "HTML içinden export parse edilmeli");
assert.equal(fromHtml?.meta.source, "visastep-web");
assert.equal((fromHtml?.applicant.personal as Record<string, string>).firstName, "Test");
console.log("✓ Özet HTML → JSON roundtrip");

console.log("\nTüm kontroller geçti.");
