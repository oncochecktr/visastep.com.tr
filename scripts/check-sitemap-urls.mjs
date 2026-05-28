import { setTimeout as sleep } from "node:timers/promises";

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://www.visastep.com.tr";

const SITEMAP_URL = `${SITE.replace(/\/$/, "")}/sitemap.xml`;

function pickUrlFromLoc(line) {
  const m = line.match(/<loc>(.*?)<\/loc>/);
  return m?.[1] || null;
}

async function fetchText(url) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return await res.text();
}

async function headOrGet(url) {
  // Some edges/CDNs can be weird with HEAD. Try HEAD, fallback to GET.
  try {
    const r = await fetch(url, { method: "HEAD", redirect: "follow" });
    return { ok: r.ok, status: r.status };
  } catch {
    const r = await fetch(url, { method: "GET", redirect: "follow" });
    return { ok: r.ok, status: r.status };
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let idx = 0;
  await Promise.all(
    Array.from({ length: concurrency }).map(async () => {
      while (true) {
        const i = idx++;
        if (i >= items.length) return;
        results[i] = await worker(items[i], i);
      }
    }),
  );
  return results;
}

console.log(`Sitemap URL: ${SITEMAP_URL}`);
const xml = await fetchText(SITEMAP_URL);
const urls = xml
  .split("\n")
  .map(pickUrlFromLoc)
  .filter(Boolean);

console.log(`Found ${urls.length} URLs in sitemap.`);

// Be nice to the server.
const CONCURRENCY = Number(process.env.SITEMAP_CHECK_CONCURRENCY || 10);
const DELAY_MS = Number(process.env.SITEMAP_CHECK_DELAY_MS || 0);

const checks = await runPool(urls, CONCURRENCY, async (url) => {
  if (DELAY_MS) await sleep(DELAY_MS);
  const r = await headOrGet(url);
  return { url, ...r };
});

const bad = checks.filter((x) => !x.ok);
if (!bad.length) {
  console.log("OK ✅ No non-200 URLs found.");
  process.exit(0);
}

console.log(`NON-OK ❌ Found ${bad.length} bad URLs:`);
for (const b of bad.slice(0, 50)) {
  console.log(`- ${b.status} ${b.url}`);
}
process.exit(1);

