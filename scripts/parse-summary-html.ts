/**
 * VisaStep özet HTML → JSON
 * Kullanım: npx tsx scripts/parse-summary-html.ts dosya.html [--out cikti.json]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { exportToJsonString } from "../lib/application-form/export";
import { parseSummaryHtmlFile } from "../lib/application-form/parse-summary-html";

const args = process.argv.slice(2);
const fileArg = args.find((a) => !a.startsWith("--"));
const outIdx = args.indexOf("--out");
const outPath = outIdx >= 0 ? args[outIdx + 1] : null;

if (!fileArg) {
  console.error("Kullanım: npx tsx scripts/parse-summary-html.ts <ozet.html> [--out basvuru.json]");
  process.exit(1);
}

const htmlPath = resolve(process.cwd(), fileArg);
const html = readFileSync(htmlPath, "utf-8");
const payload = parseSummaryHtmlFile(html);
const json = exportToJsonString(payload, true);

if (outPath) {
  writeFileSync(resolve(process.cwd(), outPath), json, "utf-8");
  console.log(`Yazıldı: ${outPath}`);
  console.log(`Referans: ${payload.meta.exportedAt} · ${payload.meta.visaPurposeLabel ?? payload.meta.visaPurpose ?? "—"}`);
} else {
  process.stdout.write(json);
}
