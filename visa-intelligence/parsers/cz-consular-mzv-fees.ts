import { czConsularMzvSchengenFeeSnapshot } from "../domains/fees/seeds/cz-consular-mzv-schengen";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function parseConsularFees(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];

  if (/SCHENGEN VISA[\s\S]{0,120}?children 6-11[\s\S]{0,120}?EUR 45/i.test(html)) {
    rows.push({ visa_type: "Schengen — 6–11 yaş", amount: 45, currency: "EUR" });
  }
  if (/SCHENGEN VISA[\s\S]{0,120}?children up to 6[\s\S]{0,120}?free of charge/i.test(html)) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }
  if (/SCHENGEN VISA[\s\S]{0,80}?\(type C, A\)[\s\S]{0,80}?EUR 90/i.test(html)) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }

  return rows;
}

/** Czech MFA — Schengen consular fees (mzv.gov.cz). */
export const czConsularMzvFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${czConsularMzvFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = parseConsularFees(html);

    if (rows.length === 0) {
      return {
        rows: czConsularMzvSchengenFeeSnapshot,
        parser_version: `${czConsularMzvFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${czConsularMzvFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 3 ? 0.92 : 0.75,
    };
  },
};

export { czConsularMzvSchengenFeeSnapshot };
