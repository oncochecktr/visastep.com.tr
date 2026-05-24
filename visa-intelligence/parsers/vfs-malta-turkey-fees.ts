import { vfsMaltaTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-malta-turkey";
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
    /Schengen Visa \(\+12 age\)\s*<\/td>[\s\S]{0,200}?>\s*90\s*</i.test(html) ||
    /Schengen Visa \(\+12 age\)\s*\|\s*90/i.test(html) ||
    /Schengen Vizesi \(12 yaş üzeri\)\s*<\/td>[\s\S]{0,200}?>\s*90\s*</i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }

  if (
    /Schengen Visa \(6[\s\S]{0,80}?12[\s\S]{0,80}?\)\s*<\/td>[\s\S]{0,200}?>\s*45\s*</i.test(html) ||
    /Schengen Visa \(6[\s\S]{0,40}?12[\s\S]{0,40}?\)\s*\|\s*45/i.test(html) ||
    /Schengen Vizesi \(6-12 yaş[\s\S]{0,80}?\)\s*<\/td>[\s\S]{0,200}?>\s*45\s*</i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 6–12 yaş", amount: 45, currency: "EUR" });
  }

  if (
    /Schengen Visa \(0[\s\S]{0,20}?6[\s\S]{0,20}?age\)\s*<\/td>[\s\S]{0,200}?>\s*0\s*</i.test(html) ||
    /Schengen Visa \(0[\s\S]{0,20}?6[\s\S]{0,20}?age\)\s*\|\s*0/i.test(html) ||
    /Schengen Vizesi \(6 yaş altı\)\s*<\/td>[\s\S]{0,200}?>\s*0/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  } else if (rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }

  return rows;
}

function parseServiceCharge(html: string): ParseResult["rows"] {
  const match =
    html.match(/(\d+(?:[.,]\d+)?)\s*Euro service fee charged for each applications/i) ??
    html.match(/her başvuru için (\d+(?:[.,]\d+)?)\s*€\s*VFS Global servis/i);
  if (!match) return [];

  const amount = parseEuroAmount(match[1]);
  if (amount == null) return [];

  return [
    {
      visa_type: "VFS hizmet bedeli (VAC başvurusu, nakit EUR)",
      amount,
      currency: "EUR",
    },
  ];
}

/** VFS Malta/Turkey — one-pager. */
export const vfsMaltaTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsMaltaTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsMaltaTurkeyFeeSnapshot,
        parser_version: `${vfsMaltaTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsMaltaTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsMaltaTurkeyFeeSnapshot };
