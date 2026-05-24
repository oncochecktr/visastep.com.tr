import { vfsCroatiaTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-croatia-turkey";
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
    /Visa fee\|90\s*€/i.test(html) ||
    /Schengen Visa \(Age 12 and over\)[^|\n]*\|(\d+)/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }

  if (
    /Children under 6-12[\s\S]{0,80}?\|0\s*€/i.test(html) ||
    /Schengen Visa \(Between 6[\s\S]{0,30}?years old\)[^|\n]*\|0/i.test(html)
  ) {
    rows.push({
      visa_type: "Schengen — 6–12 yaş (konsolosluk ücretsiz)",
      amount: 0,
      currency: "EUR",
    });
  }

  if (/Children under 0-6[\s\S]{0,80}?(?:No fee|0\s*€)/i.test(html)) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  } else if (rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }

  if (/Nationals of Armenia[\s\S]{0,160}?\|35\s*€/i.test(html) || /Ukraine\|35\s*€/i.test(html)) {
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
    html.match(/VFS Service Fee per applicant\|(\d+(?:[.,]\d+)?)/i) ??
    html.match(/Service fee[\s\S]{0,120}?(\d+(?:[.,]\d+)?)\s*€/i);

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

/** VFS Croatia/Turkey — one-pager (SPA visa-type sayfası yerine). */
export const vfsCroatiaTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsCroatiaTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsCroatiaTurkeyFeeSnapshot,
        parser_version: `${vfsCroatiaTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsCroatiaTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsCroatiaTurkeyFeeSnapshot };
