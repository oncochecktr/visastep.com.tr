import fs from "node:fs";

const path = "app/components/assessment/RiskAnaliz.tsx";
const content = fs.readFileSync(path, "utf8");

const resultBlock = `  if (result) {
    const SEV_COLOR: Record<AssessmentSeverity, string> = {
      GÜÇLÜ: "text-emerald-600 dark:text-emerald-400",
      MAKUL: "text-amber-600 dark:text-amber-400",
      RİSKLİ: "text-orange-500 dark:text-orange-400",
      KRİTİK: "text-red-600 dark:text-red-400",
    };
    const FILL_COLOR: Record<AssessmentSeverity, string> = {
      GÜÇLÜ: "bg-emerald-500",
      MAKUL: "bg-amber-500",
      RİSKLİ: "bg-orange-500",
      KRİTİK: "bg-red-600",
    };
    const BADGE_BG: Record<AssessmentSeverity, string> = {
      GÜÇLÜ: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
      MAKUL: "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
      Relying on regex replace between if (result) and FORM comment

const patched = content.replace(
  /  if \(result\) \{[\s\S]*?  \/\/ ─── FORM ─────────────────────────────────────────────────────────────────/,
  `${resultBlock}\n\n  // ─── FORM ─────────────────────────────────────────────────────────────────`,
);

fs.writeFileSync(path, patched, "utf8");
