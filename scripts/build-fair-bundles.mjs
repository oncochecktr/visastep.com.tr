/**
 * Raw scrape → public/data/fairs paketleri (list + per-id detail + manifest)
 * Kullanım: node scripts/build-fair-bundles.mjs
 *   node scripts/build-fair-bundles.mjs --all   # FR/NL dahil
 */

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const RAW_DIR = "scripts/data/fairs/raw";
const OUT_DIR = "public/data/fairs";
const VERSION = "v1";
const BUILD_ALL = !process.argv.includes("--de-only");

const COUNTRY_META = {
  de: { label: "Germany", labelTr: "Almanya", active: true },
  fr: { label: "France", labelTr: "Fransa", active: true },
  nl: { label: "Netherlands", labelTr: "Hollanda", active: true },
};

function sha256(str) {
  return createHash("sha256").update(str, "utf8").digest("hex");
}

function fairId(detailUrl, title) {
  if (detailUrl) {
    const m = detailUrl.match(/f-([a-z0-9-]+?)(?:-\d+)?\.html/i);
    if (m) return m[1];
  }
  return (
    title
      ?.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) ?? "unknown"
  );
}

function buildSearchText(f) {
  return [f.title, f.city, f.venue, f.sector, ...(f.sectors ?? []), f.summary, f.firma_adi, f.country]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function toListItem(f, country) {
  const id = fairId(f.detail_url, f.title);
  return {
    id,
    country,
    title: f.title,
    city: f.city ?? null,
    date: f.date ?? null,
    sector: f.sector ?? null,
    searchText: buildSearchText({ ...f, country }),
  };
}

function toDetail(f, country) {
  const id = fairId(f.detail_url, f.title);
  return {
    id,
    country,
    title: f.title,
    city: f.city ?? null,
    date: f.date ?? null,
    venue: f.venue ?? null,
    cycle: f.cycle ?? null,
    sector: f.sector ?? null,
    sectors: f.sectors ?? [],
    summary: f.summary ?? null,
    tel: f.tel ?? null,
    email: f.email ?? null,
    firma_adi: f.firma_adi ?? null,
    adres: f.adres ?? null,
    detailUrl: f.detail_url ?? null,
    organizer: f.organizer ?? null,
    venue_contact: f.venue_contact ?? null,
    extra: f.extra
      ? {
          description: f.extra.description ?? null,
          audience: f.extra.audience ?? null,
          official_website: f.extra.official_website ?? null,
        }
      : null,
  };
}

function buildCountry(country) {
  const rawPath = join(RAW_DIR, `${country}.json`);
  if (!existsSync(rawPath)) {
    console.warn(`Skip ${country}: no raw file`);
    return null;
  }

  const raw = JSON.parse(readFileSync(rawPath, "utf8"));
  const fairs = raw.fairs ?? [];
  const list = fairs.map((f) => toListItem(f, country));
  const listJson = JSON.stringify({ version: VERSION, country, fairs: list });
  const listChecksum = sha256(listJson);
  const listGzip = gzipSync(Buffer.from(listJson, "utf8"));

  const countryDir = join(OUT_DIR, country);
  const detailsDir = join(countryDir, "details");
  rmSync(detailsDir, { recursive: true, force: true });
  mkdirSync(detailsDir, { recursive: true });
  mkdirSync(countryDir, { recursive: true });

  writeFileSync(join(countryDir, `list.${VERSION}.json`), listJson, "utf8");

  for (const f of fairs) {
    const detail = toDetail(f, country);
    writeFileSync(join(detailsDir, `${detail.id}.json`), JSON.stringify(detail), "utf8");
  }

  const meta = COUNTRY_META[country];
  return {
    country,
    version: VERSION,
    active: meta.active ?? false,
    comingSoon: meta.comingSoon ?? false,
    label: meta.label,
    labelTr: meta.labelTr,
    recordCount: list.length,
    listPath: `/data/fairs/${country}/list.${VERSION}.json`,
    checksum: listChecksum,
    gzipKb: Math.round((listGzip.length / 1024) * 10) / 10,
    estimatedMemoryKb: Math.round(Buffer.byteLength(listJson, "utf8") / 1024),
  };
}

function manifestEntryFromMeasurement(country) {
  const reportPath = "scripts/data/fairs/measurement-report.json";
  if (!existsSync(reportPath)) return {};
  const report = JSON.parse(readFileSync(reportPath, "utf8"));
  const c = report.countries?.[country];
  if (!c) return {};
  return {
    recordCount: c.fairCount,
    gzipKb: Math.round((c.normalized?.gzipBytes ?? 0) / 1024),
    listGzipKb: Math.round((c.listOnly?.gzipBytes ?? 0) / 1024),
    estimatedMemoryKb: Math.round((c.normalized?.compactBytes ?? 0) / 1024),
  };
}

const manifest = {
  schemaVersion: 1,
  builtAt: new Date().toISOString(),
  countries: {},
};

const toBuild = BUILD_ALL ? ["de", "fr", "nl"] : ["de"];

for (const c of toBuild) {
  const built = buildCountry(c);
  if (built) manifest.countries[c] = built;
}

for (const c of ["fr", "nl"]) {
  if (manifest.countries[c]) continue;
  const meta = COUNTRY_META[c];
  manifest.countries[c] = {
    country: c,
    version: VERSION,
    active: false,
    comingSoon: true,
    label: meta.label,
    labelTr: meta.labelTr,
    listPath: null,
    checksum: null,
    ...manifestEntryFromMeasurement(c),
  };
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2), "utf8");
console.log("manifest →", join(OUT_DIR, "manifest.json"));
console.log(JSON.stringify(manifest, null, 2));
