/**
 * EventsEye — ülke bazlı fuar scrape (DE / FR / NL)
 * Kullanım: COUNTRY=de node scripts/scrape-eventseye-country.mjs
 *   OUTPUT_FILE=scripts/data/fairs/raw/de.json QUIET=1
 */

import * as cheerio from "cheerio";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const BASE = "https://www.eventseye.com";

const COUNTRY_CONFIG = {
  de: { slug: "germany", label: "Germany" },
  fr: { slug: "france", label: "France" },
  nl: { slug: "netherlands", label: "Netherlands" },
};

const COUNTRY = (process.env.COUNTRY ?? "de").toLowerCase();
const cfg = COUNTRY_CONFIG[COUNTRY];
if (!cfg) {
  console.error(`Unknown COUNTRY=${COUNTRY}. Use: de | fr | nl`);
  process.exit(1);
}

const LIST_START = `${BASE}/fairs/c1_trade-shows_${cfg.slug}.html`;
const LIMIT = process.env.LIMIT ? Number(process.env.LIMIT) : 0;
const MAX_PAGES = process.env.PAGES ? Number(process.env.PAGES) : 0;
const DELAY_MS = process.env.DELAY_MS ? Number(process.env.DELAY_MS) : 300;
const CONCURRENCY = process.env.CONCURRENCY ? Number(process.env.CONCURRENCY) : 4;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; VisaStepBot/1.0; +https://visastep.com.tr)",
      Accept: "text/html",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  return new TextDecoder("windows-1252").decode(buf);
}

function absUrl(href) {
  if (!href) return null;
  if (href.startsWith("http")) return href;
  if (href.startsWith("/")) return `${BASE}${href}`;
  return `${BASE}/fairs/${href}`;
}

function parseListPage(html) {
  const $ = cheerio.load(html);
  const fairs = [];

  $("table.tradeshows tbody tr").each((_, row) => {
    const $row = $(row);
    const $link = $row.find("td").first().find("a[href^='f-']").first();
    if (!$link.length) return;

    const href = $link.attr("href");
    const title = $link.find("b").first().text().trim();
    const summary = $link.find("i").first().text().trim();
    const cycle = $row.find("td").eq(1).text().trim();

    const $venueTd = $row.find("td").eq(2);
    const city = $venueTd.find("a").first().text().trim() || null;
    const venue =
      $venueTd.find("a").eq(1).text().trim() || $venueTd.text().replace(city ?? "", "").trim() || null;

    const $dateTd = $row.find("td").last();
    const dateMain = $dateTd
      .contents()
      .filter((_, n) => n.type === "text")
      .text()
      .trim();
    const duration = $dateTd.find("i").text().trim() || null;
    const date = [dateMain, duration].filter(Boolean).join(" · ");

    fairs.push({
      title,
      city,
      venue,
      date,
      cycle,
      summary,
      detail_url: absUrl(href),
    });
  });

  const nextHref = $(".pages-links a[title*='continued'], .pages-links a:contains('Next')")
    .first()
    .attr("href");
  const nextPageUrl = nextHref ? absUrl(nextHref.startsWith("c1_") ? `/fairs/${nextHref}` : nextHref) : null;

  return { fairs, nextPageUrl };
}

function textLinesFromBlock($, $text, countryLabel) {
  const clone = $text.clone();
  clone.find("a, .ev-phone, .ev-fax").remove();
  return (
    clone
      .html()
      ?.split(/<br\s*\/?>/i)
      .map((line) => cheerio.load(`<div>${line}</div>`)("div").text().replace(/\s+/g, " ").trim())
      .filter((line) => line && line !== countryLabel && !new RegExp(`^${countryLabel}$`, "i").test(line)) ?? []
  );
}

function parseContactBlock($, $root, countryLabel) {
  const $text = $root.find(".text").first();
  if (!$text.length) return null;

  const name =
    $text.find("a.orglink, a.placelink").first().text().trim() ||
    $text.contents().filter((_, n) => n.type === "text").first().text().trim() ||
    null;

  const tel = $text.find(".ev-phone").first().text().trim() || null;
  const fax = $text.find(".ev-fax").first().text().trim() || null;
  const emailHref = $text.find("a.ev-mail[href^='mailto:']").first().attr("href");
  const email = emailHref ? emailHref.replace(/^mailto:/i, "").split("?")[0].trim() : null;
  const website = $text.find("a.ev-web").first().attr("href") || null;

  const addressLines = textLinesFromBlock($, $text, countryLabel);
  const adres = addressLines.filter((l) => l !== name).join(", ") || null;

  return { firma_adi: name, adres, tel, fax, email, website };
}

function parseDetailPage(html, countryLabel) {
  const $ = cheerio.load(html);

  const sectors = [];
  $(".industries a").each((_, a) => {
    const t = $(a).text().trim();
    if (t) sectors.push(t);
  });
  const sector = sectors.length ? sectors.join(" | ") : null;

  const description =
    $(".description").clone().children("h2").remove().end().text().replace(/\s+/g, " ").trim() || null;
  const audience =
    $(".audience").clone().children("h2").remove().end().text().replace(/\s+/g, " ").trim() || null;
  const cycle = $(".cycle").clone().children("h2").remove().end().text().replace(/\s+/g, " ").trim() || null;

  const organizers = [];
  $(".orgs .org").each((_, el) => {
    const block = parseContactBlock($, $(el), countryLabel);
    if (block) organizers.push(block);
  });

  const venues = [];
  $(".venues .venue").each((_, el) => {
    const block = parseContactBlock($, $(el), countryLabel);
    if (block) venues.push(block);
  });

  const primaryOrg = organizers[0] ?? null;
  const primaryVenue = venues[0] ?? null;

  const eventEmails = [];
  $(".more-info a.ev-mail[href^='mailto:']").each((_, a) => {
    const m = $(a).attr("href")?.replace(/^mailto:/i, "").split("?")[0].trim();
    if (m) eventEmails.push(m);
  });

  const officialWebsite = $(".more-info a.ev-web").first().attr("href") || null;
  const eventTel = $(".more-info .ev-phone").first().text().trim() || null;

  const concurrentFairs = [];
  $(".concurrent-fairs .body a").each((_, a) => {
    concurrentFairs.push({
      title: $(a).text().trim(),
      detail_url: absUrl($(a).attr("href")),
    });
  });

  const datesTable = [];
  $("table.dates tbody tr").each((_, tr) => {
    const cells = $(tr)
      .find("td")
      .map((__, td) => $(td).text().replace(/\s+/g, " ").trim())
      .get();
    if (cells.length) datesTable.push({ date: cells[0], city: cells[1], venue: cells[2] });
  });

  const extra = {
    description,
    audience,
    cycle_detail: cycle,
    official_website: officialWebsite,
    event_emails: [...new Set(eventEmails)],
    event_tel: eventTel || null,
    organizers,
    venues,
    concurrent_fairs: concurrentFairs,
    dates_table: datesTable,
    meta_description: $('meta[name="description"]').attr("content") || null,
  };

  return {
    sector,
    sectors,
    tel: primaryOrg?.tel ?? primaryVenue?.tel ?? eventTel ?? null,
    email: primaryOrg?.email ?? eventEmails[0] ?? primaryVenue?.email ?? null,
    firma_adi: primaryOrg?.firma_adi ?? null,
    adres: primaryOrg?.adres ?? primaryVenue?.adres ?? null,
    organizer: primaryOrg,
    venue_contact: primaryVenue,
    extra,
  };
}

async function collectAllListings() {
  const all = [];
  let url = LIST_START;
  let pageNum = 0;

  while (url) {
    pageNum += 1;
    if (MAX_PAGES > 0 && pageNum > MAX_PAGES) break;

    const html = await fetchHtml(url);
    const { fairs, nextPageUrl } = parseListPage(html);
    all.push(...fairs);
    process.stderr.write(`[${COUNTRY}] list page ${pageNum}: +${fairs.length} (total ${all.length})\n`);
    url = nextPageUrl;
    if (url) await sleep(DELAY_MS);
  }

  return all;
}

async function mapPool(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;

  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

async function main() {
  const listed = await collectAllListings();
  let toEnrich = listed;
  if (LIMIT > 0) toEnrich = listed.slice(0, LIMIT);

  const enriched = await mapPool(toEnrich, CONCURRENCY, async (fair, idx) => {
    if (idx > 0 && idx % 50 === 0) {
      process.stderr.write(`[${COUNTRY}] detail ${idx}/${toEnrich.length}\n`);
    }
    if (idx > 0) await sleep(DELAY_MS);
    try {
      const html = await fetchHtml(fair.detail_url);
      const detail = parseDetailPage(html, cfg.label);
      return {
        country: COUNTRY,
        title: fair.title,
        city: fair.city,
        date: fair.date,
        sector: detail.sector,
        detail_url: fair.detail_url,
        tel: detail.tel,
        email: detail.email,
        firma_adi: detail.firma_adi,
        adres: detail.adres,
        venue: fair.venue,
        cycle: fair.cycle,
        summary: fair.summary,
        ...detail,
      };
    } catch (err) {
      return {
        country: COUNTRY,
        ...fair,
        sector: null,
        tel: null,
        email: null,
        firma_adi: null,
        adres: null,
        scrape_error: err instanceof Error ? err.message : String(err),
      };
    }
  });

  const output = {
    country: COUNTRY,
    source: LIST_START,
    scraped_at: new Date().toISOString(),
    total_listed: listed.length,
    total_output: enriched.length,
    fairs: enriched,
  };

  const defaultOut = `scripts/data/fairs/raw/${COUNTRY}.json`;
  const outPath = process.env.OUTPUT_FILE ?? defaultOut;
  mkdirSync(dirname(outPath), { recursive: true });

  const json = JSON.stringify(output, null, 2);
  writeFileSync(outPath, json, "utf8");
  process.stderr.write(`Wrote ${enriched.length} fairs → ${outPath} (${(Buffer.byteLength(json) / 1024 / 1024).toFixed(2)} MB)\n`);

  if (process.env.QUIET !== "1") {
    console.log(
      JSON.stringify(
        {
          country: COUNTRY,
          source: output.source,
          scraped_at: output.scraped_at,
          total_listed: output.total_listed,
          total_output: output.total_output,
          output_file: outPath,
          bytes: Buffer.byteLength(json),
        },
        null,
        2,
      ),
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
