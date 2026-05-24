import { vfsDenmarkTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-denmark-turkey";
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

  if (
    /12 yaşından büyük[\s\S]{0,400}?90\s*EURO/i.test(html) ||
    /12 years old[\s\S]{0,400}?90\s*EURO/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }

  if (/6-11 yaş[\s\S]{0,120}?45\s*EURO/i.test(html) || /6-11 years[\s\S]{0,120}?45\s*Euro/i.test(html)) {
    rows.push({ visa_type: "Schengen — 6–11 yaş", amount: 45, currency: "EUR" });
  }

  if (
    /0-5 yaş[\s\S]{0,120}?Ücretsiz/i.test(html) ||
    /0-5 years[\s\S]{0,120}?(?:free|no charge|ücretsiz)/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 0–5 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  } else if (rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
    rows.push({ visa_type: "Schengen — 0–5 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }

  return rows;
}

function parseServiceCharge(html: string): ParseResult["rows"] {
  const match =
    html.match(/VFS Hizmet Ücreti:[\s\S]{0,200}?\((\d+(?:[.,]\d+)?)\s*Euro\)/i) ??
    html.match(/VFS Service Fee[\s\S]{0,200}?Euro\s*(\d+(?:[.,]\d+)?)/i) ??
    html.match(/\((\d+(?:[.,]\d+)?)\s*Euro\)[\s\S]{0,80}?VFS Hizmet/i);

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

/** VFS Denmark/Turkey — one-pager. */
export const vfsDenmarkTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsDenmarkTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsDenmarkTurkeyFeeSnapshot,
        parser_version: `${vfsDenmarkTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsDenmarkTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsDenmarkTurkeyFeeSnapshot };
