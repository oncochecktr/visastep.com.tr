/**
 * DE + FR + NL sırayla scrape (rate limit dostu)
 */
import { spawn } from "node:child_process";

const countries = ["de", "fr", "nl"];

function run(country) {
  return new Promise((resolve, reject) => {
    const env = {
      ...process.env,
      COUNTRY: country,
      QUIET: "1",
      OUTPUT_FILE: `scripts/data/fairs/raw/${country}.json`,
    };
    console.error(`\n=== Scraping ${country.toUpperCase()} ===`);
    const child = spawn("node", ["scripts/scrape-eventseye-country.mjs"], {
      env,
      stdio: "inherit",
      shell: true,
    });
    child.on("close", (code) => (code === 0 ? resolve() : reject(new Error(`${country} failed: ${code}`))));
  });
}

for (const c of countries) {
  await run(c);
}
console.error("\nAll countries done. Run: node scripts/measure-fair-payloads.mjs");
