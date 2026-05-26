/**
 * Raw scrape JSON → boyut / gzip / normalize / list-detail split ölçümü
 * Kullanım: node scripts/measure-fair-payloads.mjs
 */

import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { performance } from "node:perf_hooks";

const RAW_DIR = "scripts/data/fairs/raw";
const COUNTRIES = ["de", "fr", "nl"];

function sha256(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

function fairId(detailUrl, title) {
  if (detailUrl) {
    const m = detailUrl.match(/f-([^/]+?)(?:-\d+)?\.html/i);
    if (m) return m[1];
  }
  return title?.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 80) ?? "unknown";
}

function buildSearchText(f) {
  const parts = [
    f.title,
    f.city,
    f.venue,
    f.sector,
    ...(f.sectors ?? []),
    f.summary,
    f.firma_adi,
    f.country,
  ];
  return parts
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Canonical — extra/raw kırpılmış */
function toNormalized(f) {
  return {
    id: fairId(f.detail_url, f.title),
    country: f.country ?? "de",
    title: f.title,
    city: f.city ?? null,
    date: f.date ?? null,
    venue: f.venue ?? null,
    cycle: f.cycle ?? null,
    sector: f.sector ?? null,
    sectors: f.sectors ?? [],
    searchText: buildSearchText(f),
    tel: f.tel ?? null,
    email: f.email ?? null,
    firma_adi: f.firma_adi ?? null,
    adres: f.adres ?? null,
    detailUrl: f.detail_url ?? null,
    summary: f.summary ?? null,
  };
}

function toListItem(f) {
  const n = toNormalized(f);
  return {
    id: n.id,
    country: n.country,
    title: n.title,
    city: n.city,
    date: n.date,
    sector: n.sector,
    searchText: n.searchText,
  };
}

function toDetailOnly(f) {
  return {
    id: fairId(f.detail_url, f.title),
    country: f.country ?? "de",
    summary: f.summary ?? null,
    tel: f.tel ?? null,
    email: f.email ?? null,
    firma_adi: f.firma_adi ?? null,
    adres: f.adres ?? null,
    organizer: f.organizer ?? null,
    venue_contact: f.venue_contact ?? null,
    extra: f.extra ?? null,
  };
}

function measureJson(label, obj) {
  const pretty = JSON.stringify(obj, null, 2);
  const compact = JSON.stringify(obj);
  const gz = gzipSync(Buffer.from(compact, "utf8"));
  return {
    label,
    count: Array.isArray(obj.fairs) ? obj.fairs.length : Array.isArray(obj) ? obj.length : 1,
    prettyBytes: Buffer.byteLength(pretty, "utf8"),
    compactBytes: Buffer.byteLength(compact, "utf8"),
    gzipBytes: gz.length,
    checksum: sha256(compact),
  };
}

function benchParse(jsonStr, rounds = 5) {
  const times = [];
  for (let i = 0; i < rounds; i++) {
    const t0 = performance.now();
    JSON.parse(jsonStr);
    times.push(performance.now() - t0);
  }
  times.sort((a, b) => a - b);
  return {
    rounds,
    minMs: +times[0].toFixed(2),
    medianMs: +times[Math.floor(times.length / 2)].toFixed(2),
    maxMs: +times[times.length - 1].toFixed(2),
  };
}

/** IndexedDB benzeri: parse + structured clone yaklaşık maliyeti */
function benchPersistSimulation(compactJson, rounds = 3) {
  const times = [];
  for (let i = 0; i < rounds; i++) {
    const t0 = performance.now();
    const data = JSON.parse(compactJson);
    structuredClone(data);
    times.push(performance.now() - t0);
  }
  times.sort((a, b) => a - b);
  return {
    rounds,
    medianMs: +times[Math.floor(times.length / 2)].toFixed(2),
    note: "JSON.parse + structuredClone (IndexedDB write yaklaşık üst sınır)",
  };
}

function loadRaw(country) {
  const path = `${RAW_DIR}/${country}.json`;
  if (!existsSync(path)) return null;
  const text = readFileSync(path, "utf8");
  const data = JSON.parse(text);
  return { path, data, fileBytes: Buffer.byteLength(text, "utf8") };
}

function analyzeCountry(country, raw) {
  const fairs = raw.data.fairs ?? [];
  const normalized = fairs.map(toNormalized);
  const listOnly = fairs.map(toListItem);
  const detailOnly = fairs.map(toDetailOnly);

  const rawWrapper = raw.data;
  const normalizedBundle = { country, version: "v1", fairs: normalized };
  const listBundle = { country, version: "v1", fairs: listOnly };
  const detailBundle = { country, version: "v1", fairs: detailOnly };

  const rawFairSizes = fairs.map((f) => Buffer.byteLength(JSON.stringify(f), "utf8"));
  const avgRawFair = rawFairSizes.reduce((a, b) => a + b, 0) / (rawFairSizes.length || 1);

  const compactNormalized = JSON.stringify(normalizedBundle);
  const parseBench = benchParse(compactNormalized);
  const persistBench = benchPersistSimulation(compactNormalized);

  const extraBytes = fairs.reduce((sum, f) => {
    const base = { title: f.title, city: f.city, date: f.date, sector: f.sector };
    const withExtra = f.extra ? Buffer.byteLength(JSON.stringify(f.extra)) : 0;
    return sum + withExtra;
  }, 0);

  return {
    country,
    path: raw.path,
    fairCount: fairs.length,
    errors: fairs.filter((f) => f.scrape_error).length,
    fileOnDisk: raw.fileBytes,
    raw: measureJson("raw_wrapper", rawWrapper),
    normalized: measureJson("normalized_bundle", normalizedBundle),
    listOnly: measureJson("list_only_bundle", listBundle),
    detailOnly: measureJson("detail_only_bundle", detailBundle),
    avgFairObjectBytes: {
      raw: Math.round(avgRawFair),
      normalized: Math.round(
        normalized.reduce((s, f) => s + Buffer.byteLength(JSON.stringify(f)), 0) / (normalized.length || 1),
      ),
      listOnly: Math.round(
        listOnly.reduce((s, f) => s + Buffer.byteLength(JSON.stringify(f)), 0) / (listOnly.length || 1),
      ),
    },
    extraFieldTotalBytes: extraBytes,
    benchmarks: {
      parseNormalized: parseBench,
      persistSimulation: persistBench,
    },
    checksums: {
      normalized: measureJson("n", normalizedBundle).checksum,
    },
  };
}

function main() {
  const report = {
    measuredAt: new Date().toISOString(),
    countries: {},
    combined: null,
    missing: [],
  };

  let combinedNormalizedBytes = 0;
  let combinedNormalizedGzip = 0;
  let combinedListGzip = 0;
  let combinedDetailGzip = 0;
  let totalFairs = 0;

  for (const c of COUNTRIES) {
    const raw = loadRaw(c);
    if (!raw) {
      report.missing.push(c);
      continue;
    }
    const analysis = analyzeCountry(c, raw);
    report.countries[c] = {
      ...analysis,
      human: {
        fileOnDisk: formatBytes(analysis.fileOnDisk),
        rawCompact: formatBytes(analysis.raw.compactBytes),
        rawGzip: formatBytes(analysis.raw.gzipBytes),
        normalizedCompact: formatBytes(analysis.normalized.compactBytes),
        normalizedGzip: formatBytes(analysis.normalized.gzipBytes),
        listOnlyGzip: formatBytes(analysis.listOnly.gzipBytes),
        detailOnlyGzip: formatBytes(analysis.detailOnly.gzipBytes),
      },
    };
    combinedNormalizedBytes += analysis.normalized.compactBytes;
    combinedNormalizedGzip += analysis.normalized.gzipBytes;
    combinedListGzip += analysis.listOnly.gzipBytes;
    combinedDetailGzip += analysis.detailOnly.gzipBytes;
    totalFairs += analysis.fairCount;
  }

  report.combined = {
    totalFairs,
    countriesPresent: COUNTRIES.length - report.missing.length,
    normalizedCompactBytes: combinedNormalizedBytes,
    normalizedGzipBytes: combinedNormalizedGzip,
    listOnlyGzipBytes: combinedListGzip,
    detailOnlyGzipBytes: combinedDetailGzip,
    human: {
      normalizedCompact: formatBytes(combinedNormalizedBytes),
      normalizedGzip: formatBytes(combinedNormalizedGzip),
      listOnlyGzip: formatBytes(combinedListGzip),
      detailOnlyGzip: formatBytes(combinedDetailGzip),
    },
    mobileFirstLoadEstimate: {
      note: "İlk yükleme = 3 ülke list-only gzip toplamı (detay lazy)",
      listOnlyGzipTotal: formatBytes(combinedListGzip),
      noteFullBundle: "Tam normalized gzip (3 ülke, detay dahil)",
      fullNormalizedGzip: formatBytes(combinedNormalizedGzip),
    },
  };

  const outPath = "scripts/data/fairs/measurement-report.json";
  writeFileSync(outPath, JSON.stringify(report, null, 2), "utf8");

  console.log(JSON.stringify(report, null, 2));
  console.error(`\nReport saved → ${outPath}`);
}

main();
