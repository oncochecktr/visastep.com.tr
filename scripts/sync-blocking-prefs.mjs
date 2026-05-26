/**
 * lib/visastep-prefs.ts içindeki blocking script → public/visastep-blocking-prefs.js
 */
import { readFileSync, writeFileSync } from "node:fs";

const ts = readFileSync("lib/visastep-prefs.ts", "utf8");
const match = ts.match(/export const visastepBlockingPrefsScript = `([\s\S]*?)`;/);
if (!match) {
  console.error("visastepBlockingPrefsScript not found in lib/visastep-prefs.ts");
  process.exit(1);
}
writeFileSync("public/visastep-blocking-prefs.js", `${match[1].trim()}\n`, "utf8");
console.log("public/visastep-blocking-prefs.js updated");
