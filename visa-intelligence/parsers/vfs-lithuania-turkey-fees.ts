import { vfsLithuaniaTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-lithuania-turkey";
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
    /Normal ücret \(18 yaş[\s\S]{0,200}?90\s*€/i.test(html) ||
    /Ordinary fee \(aged 18[\s\S]{0,200}?90\s*€/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — standart harç (18+ yaş)", amount: 90, currency: "EUR" });
  }

  if (
    /0-18 yaş[\s\S]{0,200}?Ücret yok/i.test(html) ||
    /0-\s*18 years[\s\S]{0,200}?No fee/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 0–18 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  } else if (rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
    rows.push({ visa_type: "Schengen — 0–18 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }

  if (
    /Arnavutluk[\s\S]{0,400}?35\s*€/i.test(html) ||
    /Nationals of Albania[\s\S]{0,400}?35\s*€/i.test(html)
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
    html.match(/(\d+(?:[.,]\d+)?)€ \(%20 KDV dahil\) hizmet/i) ??
    html.match(/(\d+(?:[.,]\d+)?)€[^<]{0,40}KDV dahil[^<]{0,40}hizmet/i);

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

/** VFS Lithuania/Turkey — one-pager (turizm / özel ziyaret). */
export const vfsLithuaniaTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsLithuaniaTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsLithuaniaTurkeyFeeSnapshot,
        parser_version: `${vfsLithuaniaTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsLithuaniaTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsLithuaniaTurkeyFeeSnapshot };
