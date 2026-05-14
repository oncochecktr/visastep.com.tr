/**
 * Eski ürün adı sızıntısını yakalar (büyük/küçük harf varyantları).
 * `lib/visastep-prefs.ts` tüm dosya hariç (legacy anahtar sabitleri).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const SKIP_FILE = path.join(root, "lib", "visastep-prefs.ts");
const SCAN_DIRS = ["app", "lib", "locales"].map((d) => path.join(root, d));
const SCAN_FILES = [path.join(root, "PROJE.md")];

const SKIP_NAMES = new Set(["node_modules", ".next", ".git"]);

const bad = [
  { re: /\bVisaPilot\b/, label: "legacy brand (capitalized)" },
  { re: /\bvisapilot\b/i, label: "legacy brand (lowercase)" },
];

/** @param {string} dir */
function walkDir(dir, hits) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_NAMES.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walkDir(p, hits);
      continue;
    }
    if (!/\.(tsx?|jsx?|json|md|css|svg)$/.test(ent.name)) continue;
    scanFile(p, hits);
  }
}

/** @param {string} abs */
function scanFile(abs, hits) {
  if (path.normalize(abs) === path.normalize(SKIP_FILE)) return;
  const text = fs.readFileSync(abs, "utf8");
  for (const { re, label } of bad) {
    if (re.test(text)) hits.push({ file: path.relative(root, abs), label });
  }
}

const hits = [];
for (const d of SCAN_DIRS) walkDir(d, hits);
for (const f of SCAN_FILES) {
  if (fs.existsSync(f)) scanFile(f, hits);
}

if (hits.length) {
  console.error("Brand check failed — remove legacy tokens:\n");
  for (const h of hits) console.error(`  ${h.file}: ${h.label}`);
  process.exit(1);
}
console.log("Brand check OK.");
