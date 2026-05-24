import { nlConsularTurkiyeFeeSnapshot } from "../domains/fees/seeds/nl-consular-turkiye";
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
  const text = raw.trim();
  if (/free of charge|free/i.test(text)) return 0;
  if (text === "--" || !text) return null;

  const match = /€?\s*([\d.]+,\d{2}|\d+(?:[.,]\d+)?)/.exec(text);
  if (!match) return null;

  let num = match[1];
  if (/^\d{1,3}(\.\d{3})+,\d{2}$/.test(num)) {
    num = num.replace(/\./g, "").replace(",", ".");
  } else {
    num = num.replace(",", ".");
  }

  const value = Number.parseFloat(num);
  return Number.isFinite(value) ? value : null;
}

function normalizeVisaLabel(raw: string): string | null {
  const text = raw.replace(/\*+/g, "").replace(/\s+/g, " ").trim();
  if (!text || /visa facilitation for citizens/i.test(text)) return null;
  if (/mvv|caribbean/i.test(text)) return null;

  if (/^Schengen visa child \(under 6\)$/i.test(text)) return "Schengen — 0–6 yaş (ücretsiz)";
  if (/^Schengen visa child \(6\s*-\s*11\)$/i.test(text)) return "Schengen — 6–11 yaş";
  if (/^Schengen visa normal fee$/i.test(text)) return "Schengen — standart harç (12+ yaş)";
  if (/^Schengen visa, low fee/i.test(text)) {
    return "Schengen — indirimli tarife (Ermenistan, Azerbaycan, Belarus)";
  }
  if (/^Airport transit visa child \(under 6\)$/i.test(text)) {
    return "Havalimanı transit — 0–6 yaş (ücretsiz)";
  }
  if (/^Airport transit visa child \(6\s*-\s*11\)$/i.test(text)) return "Havalimanı transit — 6–11 yaş";
  if (/^Airport transit visa$/i.test(text)) return "Havalimanı transit vizesi";
  if (/^Entry visa child \(under 6\)$/i.test(text)) return "Giriş vizesi — 0–6 yaş (ücretsiz)";
  if (/^Entry visa child \(6-11\)$/i.test(text)) return "Giriş vizesi — 6–11 yaş";
  if (/^Entry visa$/i.test(text)) return "Giriş vizesi";

  return null;
}

function parseVisaFeeTable(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];
  const tableMatch = html.match(/<thead>[\s\S]*?>Visa<[\s\S]*?<\/table>/i);
  if (!tableMatch) return rows;

  for (const tr of tableMatch[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)) {
    const cells = [...tr[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => stripTags(m[1]));
    if (cells.length < 2) continue;

    const visa_type = normalizeVisaLabel(cells[0]);
    if (!visa_type) continue;

    const amount = parseEuroAmount(cells[1]);
    if (amount == null) continue;

    rows.push({ visa_type, amount, currency: "EUR" });
  }

  return rows;
}

/** Netherlands consular visa fees — netherlandsworldwide.nl/consular-fees/turkiye */
export const nlConsularTurkiyeFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${nlConsularTurkiyeFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = parseVisaFeeTable(html);

    if (rows.length === 0) {
      return {
        rows: nlConsularTurkiyeFeeSnapshot,
        parser_version: `${nlConsularTurkiyeFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${nlConsularTurkiyeFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.92 : 0.75,
    };
  },
};

export { nlConsularTurkiyeFeeSnapshot };
