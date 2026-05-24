import { vfsNetherlandsTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-netherlands-turkey";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function parseVfsServiceCharge(html: string): ParseResult["rows"] {
  const match = html.match(/service charge of (\d+) Euro/i);
  if (!match) return [];

  const amount = Number.parseInt(match[1], 10);
  if (!Number.isFinite(amount)) return [];

  return [
    {
      visa_type: "VFS hizmet bedeli (biyometri ile başvuru, KDV dahil)",
      amount,
      currency: "EUR",
    },
  ];
}

/** VFS Netherlands/Turkey service charge — one-pager (English fetch mirror). */
export const vfsNetherlandsTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsNetherlandsTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = parseVfsServiceCharge(html);

    if (rows.length === 0) {
      return {
        rows: vfsNetherlandsTurkeyFeeSnapshot,
        parser_version: `${vfsNetherlandsTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsNetherlandsTurkeyFeesParser.version}+${context.source.id}`,
      confidence: 0.9,
    };
  },
};

export { vfsNetherlandsTurkeyFeeSnapshot };
