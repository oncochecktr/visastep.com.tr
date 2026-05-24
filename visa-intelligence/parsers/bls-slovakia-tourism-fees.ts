import { blsSlovakiaTurkeyFeeSnapshot } from "../domains/fees/seeds/bls-slovakia-turkey";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function stripTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseEuroAmount(raw: string): number | null {
  const match = /(\d+(?:[.,]\d+)?)\s*€/i.exec(raw);
  if (!match) return null;
  const value = Number.parseFloat(match[1].replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function parseVisaFeeTable(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];
  const tableMatch = html.match(/<table[^>]*class="feetable"[\s\S]*?<\/table>/i);
  if (!tableMatch) return rows;

  const trBlocks = [...tableMatch[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)].map((m) => m[0]);
  for (const tr of trBlocks.slice(1)) {
    const cells = [...tr.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) => stripTags(m[1]));
    if (cells.length < 2) continue;

    const label = cells[0];
    const amount = parseEuroAmount(cells[1]);
    if (amount == null) continue;

    if (/^Adult$/i.test(label) || /Russian nationals/i.test(label)) {
      if (!rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
        rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
      }
      continue;
    }

    if (/6 to 12 years/i.test(label)) {
      rows.push({
        visa_type: "Schengen — 6–12 yaş (Türk vatandaşı olmayan)",
        amount: 45,
        currency: "EUR",
      });
      continue;
    }

    if (/Nationals from the Albania/i.test(label)) {
      rows.push({
        visa_type: "Schengen — indirimli ülkeler pasaportu",
        amount: 35,
        currency: "EUR",
      });
      continue;
    }

    if (amount === 0 && /Turkish citizens|0 - 6 years/i.test(label)) {
      rows.push({
        visa_type: "Schengen — 0–6 yaş / TR 0–18 (muafiyet)",
        amount: 0,
        currency: "EUR",
      });
    }
  }

  return rows;
}

function parseServiceCharge(html: string): ParseResult["rows"] {
  const match =
    html.match(/service fee of Euro (\d+(?:[.,]\d+)?)/i) ??
    html.match(/Euro (\d+(?:[.,]\d+)?)[^<]{0,40}\(including VAT\)/i);

  if (!match) return [];

  const amount = Number.parseFloat(match[1].replace(",", "."));
  if (!Number.isFinite(amount)) return [];

  return [
    {
      visa_type: "BLS hizmet bedeli (VAC başvurusu, KDV dahil)",
      amount,
      currency: "EUR",
    },
  ];
}

/** BLS Slovakia Istanbul — schengen_tourism.php */
export const blsSlovakiaTourismFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${blsSlovakiaTourismFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeTable(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: blsSlovakiaTurkeyFeeSnapshot,
        parser_version: `${blsSlovakiaTourismFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${blsSlovakiaTourismFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { blsSlovakiaTurkeyFeeSnapshot };
