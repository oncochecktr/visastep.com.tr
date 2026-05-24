import { vfsNorwayTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-norway-turkey";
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
    /12 yaş ve üstü[\s\S]{0,200}?>\s*90\s*</i.test(html) ||
    /12 age and over[\s\S]{0,200}?>\s*90\s*</i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }

  if (
    /6-12 yaş[\s\S]{0,200}?>\s*45\s*</i.test(html) ||
    /6\s*-\s*12 years[\s\S]{0,200}?>\s*45\s*</i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 6–12 yaş", amount: 45, currency: "EUR" });
  }

  if (
    /6 yaş altı[\s\S]{0,200}?muaft/i.test(html) ||
    /under the age of 6/i.test(html) ||
    /Children under 6/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  } else if (rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }

  if (
    /Arnavutluk[\s\S]{0,2000}?>\s*35\s*</i.test(html) ||
    /nationals of Albania[\s\S]{0,2000}?>\s*35\s*</i.test(html)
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
    html.match(/(\d+(?:[.,]\d+)?)\s*Euro VFS Global servis/i) ??
    html.match(/(\d+(?:[.,]\d+)?)\s*EUR VFS service fee charged/i);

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

/** VFS Norway/Turkey — one-pager (turist Schengen). */
export const vfsNorwayTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsNorwayTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsNorwayTurkeyFeeSnapshot,
        parser_version: `${vfsNorwayTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsNorwayTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsNorwayTurkeyFeeSnapshot };
