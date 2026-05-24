import { plConsularTurkiyeFeeSnapshot } from "../domains/fees/seeds/pl-consular-turkiye";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function stripTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseConsularFees(html: string): ParseResult["rows"] {
  const text = stripTags(html);
  const rows: ParseResult["rows"] = [];

  if (/106\s*(?:Amerikan\s*)?Dolar/i.test(text) || /Vize harcı 106/i.test(text)) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 106, currency: "USD" });
  }
  if (/6\s*ila\s*12\s*yaş[\s\S]{0,80}?53\s*USD/i.test(text)) {
    rows.push({ visa_type: "Schengen — 6–12 yaş", amount: 53, currency: "USD" });
  }
  if (/6\s*yaşından\s*küçük/i.test(text) || /0\s*[–-]\s*6\s*yaş/i.test(text)) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "USD" });
  }

  return rows;
}

/** Poland consular Schengen fees — gov.pl/web/turkiye */
export const plConsularTurkiyeFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${plConsularTurkiyeFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = parseConsularFees(html);

    if (rows.length === 0) {
      return {
        rows: plConsularTurkiyeFeeSnapshot,
        parser_version: `${plConsularTurkiyeFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${plConsularTurkiyeFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 2 ? 0.92 : 0.75,
    };
  },
};

export { plConsularTurkiyeFeeSnapshot };
