import { vfsPolandTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-poland-turkey";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function parseVfsServiceCharge(html: string): ParseResult["rows"] {
  const match =
    html.match(/VFS SERVICE FEE[\s\S]{0,120}?(\d+(?:[.,]\d+)?)\s*Euro/i) ??
    html.match(/(\d+(?:[.,]\d+)?)\s*Euro[^.\n]{0,80}VFS SERVICE FEE/i) ??
    html.match(/(\d+(?:[.,]\d+)?)\s*Euro[\s\S]{0,40}TL olarak tahsil/i);

  if (!match) return [];

  const amount = Number.parseFloat(match[1].replace(",", "."));
  if (!Number.isFinite(amount)) return [];

  return [
    {
      visa_type: "VFS hizmet bedeli (randevu online, KDV dahil)",
      amount,
      currency: "EUR",
    },
  ];
}

/** VFS Poland/Turkey service charge — one-pager. */
export const vfsPolandTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsPolandTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = parseVfsServiceCharge(html);

    if (rows.length === 0) {
      return {
        rows: vfsPolandTurkeyFeeSnapshot,
        parser_version: `${vfsPolandTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsPolandTurkeyFeesParser.version}+${context.source.id}`,
      confidence: 0.9,
    };
  },
};

export { vfsPolandTurkeyFeeSnapshot };
