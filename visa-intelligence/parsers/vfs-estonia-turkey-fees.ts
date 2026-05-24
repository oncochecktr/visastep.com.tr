import { vfsEstoniaTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-estonia-turkey";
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
    /Ordinary fee[\s\S]{0,120}?90\s*€/i.test(html) ||
    /Normal ücret[\s\S]{0,120}?90\s*Euro/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }

  if (
    /Children between 6-12 years[\s\S]{0,120}?45\s*€/i.test(html) ||
    /6-12 yaş[\s\S]{0,120}?45\s*Euro/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 6–12 yaş", amount: 45, currency: "EUR" });
  }

  if (
    /Children between 0-6 years[\s\S]{0,120}?No fee/i.test(html) ||
    /0-6 yaş[\s\S]{0,120}?>\s*0\s*</i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  } else if (rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }

  if (
    /Nationals of Albania[\s\S]{0,160}?35\s*€/i.test(html) ||
    /Arnavutluk, Azerbaycan[\s\S]{0,200}?35\s*Euro/i.test(html)
  ) {
    rows.push({
      visa_type: "Schengen — indirimli ülkeler pasaportu",
      amount: 35,
      currency: "EUR",
    });
  }

  return rows;
}

function parseServiceCharge(html: string): ParseResult["rows"] {
  const match =
    html.match(/service charge of (\d+(?:[.,]\d+)?)\s*€/i) ??
    html.match(/(\d+(?:[.,]\d+)?)\s*€[^<]{0,40}KDV dahil\) hizmet bedeli/i);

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

/** VFS Estonia/Turkey — one-pager. */
export const vfsEstoniaTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsEstoniaTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsEstoniaTurkeyFeeSnapshot,
        parser_version: `${vfsEstoniaTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsEstoniaTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsEstoniaTurkeyFeeSnapshot };
