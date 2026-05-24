import { vfsSwitzerlandTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-switzerland-turkey";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function parseVisaFeeRows(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];

  if (/Yetişkin[\s\S]{0,120}\|\s*90\s*\|/i.test(html)) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }
  if (/Çocuk \(6[\s\S]{0,40}?12[\s\S]{0,20}?yaş\)[^|]*\|\s*45\s*\|/i.test(html)) {
    rows.push({ visa_type: "Schengen — 6–12 yaş", amount: 45, currency: "EUR" });
  }

  return rows;
}

function parseVfsServiceCharge(html: string): ParseResult["rows"] {
  const match = html.match(/VFS hizmet bedeli\s+(\d+)\s*TL/i);
  if (!match) return [];

  const amount = Number.parseInt(match[1], 10);
  if (!Number.isFinite(amount)) return [];

  return [
    {
      visa_type: "VFS hizmet bedeli (randevu sırasında, online)",
      amount,
      currency: "TRY",
    },
  ];
}

/** VFS Switzerland/Turkey — one-pager (SPA visa-type sayfası yerine). */
export const vfsSwitzerlandTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsSwitzerlandTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseVfsServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsSwitzerlandTurkeyFeeSnapshot,
        parser_version: `${vfsSwitzerlandTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsSwitzerlandTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsSwitzerlandTurkeyFeeSnapshot };
