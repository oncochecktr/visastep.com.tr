import { setTimeout as sleep } from "node:timers/promises";
import http from "node:http";
import https from "node:https";

const DEFAULT_SITE =
  process.env.SEO_CHECK_SITE ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://www.visastep.com.tr";

const SITE = normalizeOrigin(readArgValue("--site") || DEFAULT_SITE);
const ROBOTS_URL = `${SITE}/robots.txt`;
const DEFAULT_SITEMAP_URL = `${SITE}/sitemap.xml`;

const CONCURRENCY = readNumber("SEO_CHECK_CONCURRENCY", "SITEMAP_CHECK_CONCURRENCY", 8);
const DELAY_MS = readNumber("SEO_CHECK_DELAY_MS", "SITEMAP_CHECK_DELAY_MS", 0);
const TIMEOUT_MS = readNumber("SEO_CHECK_TIMEOUT_MS", null, 15000);

function readArgValue(name) {
  const index = process.argv.indexOf(name);
  if (index === -1) return null;
  return process.argv[index + 1] || null;
}

function readNumber(primary, fallback, defaultValue) {
  const raw = process.env[primary] || (fallback ? process.env[fallback] : "");
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : defaultValue;
}

function normalizeOrigin(value) {
  const url = new URL(value);
  return url.origin;
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((match) => match[1].trim());
}

function parseRobots(text) {
  const sitemaps = [];
  const groups = [];
  let current = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*/, "").trim();
    if (!line) continue;
    const sep = line.indexOf(":");
    if (sep === -1) continue;

    const key = line.slice(0, sep).trim().toLowerCase();
    const value = line.slice(sep + 1).trim();

    if (key === "sitemap") {
      sitemaps.push(value);
      continue;
    }

    if (key === "user-agent") {
      current = { agents: [value.toLowerCase()], rules: [] };
      groups.push(current);
      continue;
    }

    if ((key === "allow" || key === "disallow") && current) {
      current.rules.push({ type: key, path: value });
    }
  }

  return { sitemaps: unique(sitemaps), groups };
}

function escapeRegExp(value) {
  return value.replace(/[|\\{}()[\]^$+?.]/g, "\\$&");
}

function robotsPatternToRegex(pattern) {
  const escaped = escapeRegExp(pattern).replaceAll("\\*", ".*");
  return new RegExp(`^${escaped}`);
}

function matchingRobotRule(pathname, robots) {
  const applicable = robots.groups.filter((group) => group.agents.includes("*"));
  const rules = applicable.flatMap((group) => group.rules).filter((rule) => rule.path);
  const matches = rules.filter((rule) => robotsPatternToRegex(rule.path).test(pathname));
  if (!matches.length) return null;
  matches.sort((a, b) => b.path.length - a.path.length);
  return matches[0];
}

function requestUrl(url, { method = "GET", redirects = 0 } = {}) {
  return new Promise((resolve) => {
    const parsed = new URL(url);
    const client = parsed.protocol === "https:" ? https : http;
    const req = client.request(
      parsed,
      {
        method,
        timeout: TIMEOUT_MS,
        headers: {
          "accept-encoding": "identity",
          "user-agent": "VisaStepSeoCheck/1.0",
        },
      },
      (res) => {
        const location = res.headers.location;
        if ([301, 302, 303, 307, 308].includes(res.statusCode || 0) && location && redirects < 8) {
          res.resume();
          const nextUrl = new URL(location, parsed).toString();
          resolve(requestUrl(nextUrl, { method: method === "HEAD" ? "HEAD" : "GET", redirects: redirects + 1 }));
          return;
        }

        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            ok: (res.statusCode || 0) >= 200 && (res.statusCode || 0) < 300,
            status: res.statusCode || "ERR",
            finalUrl: url,
            text: Buffer.concat(chunks).toString("utf8"),
            contentType: String(res.headers["content-type"] || ""),
          });
        });
      },
    );

    req.on("timeout", () => {
      req.destroy(new Error(`Timeout after ${TIMEOUT_MS}ms`));
    });
    req.on("error", (error) => {
      resolve({
        ok: false,
        status: "ERR",
        finalUrl: "",
        text: "",
        contentType: "",
        error: error instanceof Error ? error.message : String(error),
      });
    });
    req.end();
  });
}

async function fetchText(url) {
  return requestUrl(url, { method: "GET" });
}

async function checkUrl(url) {
  let res = await requestUrl(url, { method: "HEAD" });

  if (!res.ok) {
    res = await requestUrl(url, { method: "GET" });
  }

  return {
    url,
    ok: res.ok,
    status: res.status,
    finalUrl: res.finalUrl || "",
    redirected: Boolean(res.finalUrl && res.finalUrl !== url),
    error: res.error,
  };
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let idx = 0;

  await Promise.all(
    Array.from({ length: Math.max(1, concurrency) }, async () => {
      while (idx < items.length) {
        const i = idx++;
        if (DELAY_MS) await sleep(DELAY_MS);
        results[i] = await worker(items[i], i);
      }
    }),
  );

  return results;
}

function printList(title, rows, limit = 50) {
  if (!rows.length) return;
  console.log(`\n${title}`);
  for (const row of rows.slice(0, limit)) console.log(row);
  if (rows.length > limit) console.log(`... and ${rows.length - limit} more`);
}

console.log(`SEO check target: ${SITE}`);
console.log(`Robots URL: ${ROBOTS_URL}`);

const robotsResponse = await fetchText(ROBOTS_URL);
const failures = [];

if (!robotsResponse.ok) {
  failures.push(
    `robots.txt returned ${robotsResponse.status}${robotsResponse.error ? ` (${robotsResponse.error})` : ""}`,
  );
}

const robots = parseRobots(robotsResponse.text);
const sitemapUrls = robots.sitemaps.length ? robots.sitemaps : [DEFAULT_SITEMAP_URL];
const offTargetSitemaps = sitemapUrls.filter((url) => {
  try {
    return new URL(url).origin !== SITE;
  } catch {
    return true;
  }
});

console.log(`Robots status: ${robotsResponse.status}`);
console.log(`Sitemap entries in robots: ${sitemapUrls.length ? sitemapUrls.join(", ") : "none"}`);
if (offTargetSitemaps.length) {
  failures.push(`${offTargetSitemaps.length} robots sitemap URL(s) are outside ${SITE}`);
}

const sitemapXmls = [];
for (const sitemapUrl of sitemapUrls) {
  const sitemap = await fetchText(sitemapUrl);
  console.log(`Sitemap status: ${sitemap.status} ${sitemapUrl}`);
  if (!sitemap.ok) {
    failures.push(`sitemap returned ${sitemap.status}: ${sitemapUrl}${sitemap.error ? ` (${sitemap.error})` : ""}`);
    continue;
  }
  if (!sitemap.text.includes("<urlset") && !sitemap.text.includes("<sitemapindex")) {
    failures.push(`sitemap does not look like XML: ${sitemapUrl}`);
  }
  sitemapXmls.push(sitemap.text);
}

const urls = unique(sitemapXmls.flatMap(extractLocs));
console.log(`Found ${urls.length} URLs in sitemap.`);

const offHost = urls.filter((url) => {
  try {
    return new URL(url).origin !== SITE;
  } catch {
    return true;
  }
});

const blockedByRobots = urls.filter((url) => {
  const parsed = new URL(url);
  const rule = matchingRobotRule(`${parsed.pathname}${parsed.search}`, robots);
  return rule?.type === "disallow";
});

const checks = await runPool(urls, CONCURRENCY, checkUrl);
const bad = checks.filter((result) => !result.ok);
const redirects = checks.filter((result) => result.ok && result.redirected);

if (offHost.length) failures.push(`${offHost.length} sitemap URL(s) are outside ${SITE}`);
if (blockedByRobots.length) failures.push(`${blockedByRobots.length} sitemap URL(s) are blocked by robots.txt`);
if (bad.length) failures.push(`${bad.length} sitemap URL(s) returned errors`);

printList(
  "Off-target robots sitemap URLs:",
  offTargetSitemaps.map((url) => `- ${url}`),
);
printList(
  "Non-OK URLs:",
  bad.map((item) => `- ${item.status} ${item.url}${item.error ? ` (${item.error})` : ""}`),
);
printList(
  "Robots-blocked sitemap URLs:",
  blockedByRobots.map((url) => `- ${url}`),
);
printList(
  "Off-host sitemap URLs:",
  offHost.map((url) => `- ${url}`),
);
printList(
  "Redirecting sitemap URLs:",
  redirects.map((item) => `- ${item.status} ${item.url} -> ${item.finalUrl}`),
  20,
);

if (failures.length) {
  console.log("\nSEO check FAILED:");
  for (const failure of failures) console.log(`- ${failure}`);
  process.exit(1);
}

console.log("\nSEO check OK: robots.txt, sitemap.xml and sitemap URLs are reachable.");
