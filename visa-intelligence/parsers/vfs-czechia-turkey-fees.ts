import { vfsCzechiaTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-czechia-turkey";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function parseEuroAmount(raw: string): number | null {
  const match = /(\d+(?:[.,]\d+)?)/.exec(raw.trim());
  if (!match) return null;
  const value = Number.parseFloat(match[1].replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function parseVfsServiceCharge(html: string): ParseResult["rows"] {
  const match =
    html.match(/VFS SERVICE FEE[\s\S]{0,120}?(\d+(?:[.,]\d+)?)\s*Euro/i) ??
    html.match(/VFS Service Fee per applicant\|(\d+(?:[.,]\d+)?)/i) ??
    html.match(/VFS Service fee of (\d+(?:[.,]\d+)?)\s*€/i) ??
    html.match(/(\d+(?:[.,]\d+)?)\s*Euro[^.\n]{0,80}VFS SERVICE FEE/i);

  if (!match) return [];

  const amount = parseEuroAmount(match[1]);
  if (amount == null) return [];

  return [
    {
      visa_type: "VFS hizmet bedeli (VAC başvurusu, KDV dahil)",
      amount,
      currency: "EUR",
    },
  ];
}

/** VFS Czechia/Turkey service charge — one-pager. */
export const vfsCzechiaTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsCzechiaTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = parseVfsServiceCharge(html);

    if (rows.length === 0) {
      return {
        rows: vfsCzechiaTurkeyFeeSnapshot,
        parser_version: `${vfsCzechiaTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsCzechiaTurkeyFeesParser.version}+${context.source.id}`,
      confidence: 0.9,
    };
  },
};

export { vfsCzechiaTurkeyFeeSnapshot };
