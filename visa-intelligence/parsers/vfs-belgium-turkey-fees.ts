import { vfsBelgiumTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-belgium-turkey";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function parseVisaFeeRows(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];

  if (/Adult[\s\S]{0,120}?90\s*Euro/i.test(html)) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }
  if (/Children between 6-12[\s\S]{0,120}?45\s*Euro/i.test(html)) {
    rows.push({ visa_type: "Schengen — 6–12 yaş", amount: 45, currency: "EUR" });
  }
  if (/Children between 0-6[\s\S]{0,120}?No Fee/i.test(html)) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }
  if (/Nationals of Georgia[\s\S]{0,160}?35\s*Euro/i.test(html)) {
    rows.push({
      visa_type: "Schengen — indirimli ülkeler pasaportu",
      amount: 35,
      currency: "EUR",
    });
  }

  return rows;
}

function parseServiceCharge(html: string): ParseResult["rows"] {
  const match = html.match(/service charge of (\d+)\s*TL(?:\s*\(\s*(\d+)\s*EUR\))?/i);
  if (!match) return [];

  const amount = Number.parseInt(match[1], 10);
  if (!Number.isFinite(amount)) return [];

  // Turist (Visa C) başvurularında genelde 985 TL; 630 TL uzun süreli kategorilerde.
  if (amount === 630) return [];

  return [
    {
      visa_type: "VFS hizmet bedeli (VAC başvurusu, KDV dahil)",
      amount,
      currency: "TRY",
    },
  ];
}

/** VFS Belgium/Turkey — one-pager (SPA visa-type sayfası yerine). */
export const vfsBelgiumTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsBelgiumTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsBelgiumTurkeyFeeSnapshot,
        parser_version: `${vfsBelgiumTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsBelgiumTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsBelgiumTurkeyFeeSnapshot };
