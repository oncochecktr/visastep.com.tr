import { vfsAustriaTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-austria-turkey";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function parseEuroAmount(raw: string): number | null {
  const match = /(\d+(?:[.,]\d+)?)/.exec(raw.trim());
  if (!match) return null;
  const value = Number.parseFloat(match[1].replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function parseVisaFeeRows(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];

  const patterns: Array<{ re: RegExp; visa_type: string; currency: "EUR"; allowZero?: boolean }> = [
    {
      re: /Schengen Visa \(Age 12 and over\)[^|\n]*\|(\d+)/i,
      visa_type: "Schengen — standart harç (12+ yaş)",
      currency: "EUR",
    },
    {
      re: /Schengen Visa \(Between 6[\s\S]{0,30}?years old\)[^|\n]*\|(\d+)/i,
      visa_type: "Schengen — 6–12 yaş",
      currency: "EUR",
    },
    {
      re: /Schengen Visa \(Between 0[\s\S]{0,30}?years old\)[^|\n]*\|(\d+)/i,
      visa_type: "Schengen — 0–6 yaş (ücretsiz)",
      currency: "EUR",
      allowZero: true,
    },
  ];

  for (const { re, visa_type, currency, allowZero } of patterns) {
    const match = re.exec(html);
    if (!match) continue;
    const amount = parseEuroAmount(match[1]);
    if (amount == null || (amount === 0 && !allowZero)) continue;
    rows.push({ visa_type, amount, currency });
  }

  return rows;
}

function parseServiceCharge(html: string): ParseResult["rows"] {
  const match =
    html.match(/VFS Service Fee per applicant\|(\d+(?:[.,]\d+)?)/i) ??
    html.match(/(\d+(?:[.,]\d+)?)\s*Euro service fee charged for each applications/i);
  if (!match) return [];

  const amount = parseEuroAmount(match[1]);
  if (amount == null) return [];

  return [
    {
      visa_type: "VFS hizmet bedeli (VAC başvurusu)",
      amount,
      currency: "EUR",
    },
  ];
}

/** VFS Austria/Turkey — one-pager (SPA visa-type sayfası yerine). */
export const vfsAustriaTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsAustriaTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsAustriaTurkeyFeeSnapshot,
        parser_version: `${vfsAustriaTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsAustriaTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsAustriaTurkeyFeeSnapshot };
