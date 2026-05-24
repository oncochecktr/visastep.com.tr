import { vfsLatviaTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-latvia-turkey";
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
    /Schengen Vizesi \(12 yaş[\s\S]{0,200}?>\s*90\s*</i.test(html) ||
    /Age 12 and over[\s\S]{0,200}?>\s*90\s*</i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }

  if (
    /6-11 yaş[\s\S]{0,200}?>\s*45\s*</i.test(html) ||
    /6-11 years[\s\S]{0,200}?>\s*45\s*</i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 6–11 yaş", amount: 45, currency: "EUR" });
  }

  if (
    /0-5 yaş[\s\S]{0,200}?>\s*0\s*</i.test(html) ||
    /0-5 years[\s\S]{0,200}?>(?:0|Gratis)\s*</i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 0–5 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  } else if (rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
    rows.push({ visa_type: "Schengen — 0–5 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }

  if (
    /Arnavutluk, Ermenistan[\s\S]{0,300}?35\s*EUR/i.test(html) ||
    /nationals of Albania, Armenia[\s\S]{0,300}?35\s*EUR/i.test(html)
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
  const rows: ParseResult["rows"] = [];

  const firstMatch =
    html.match(/(\d+(?:[.,]\d+)?)\s*€<\/strong>, daha önce/i) ??
    html.match(/a (\d+(?:[.,]\d+)?) Euro service fee shall be charged for each application if no biometric/i);

  if (firstMatch) {
    const amount = parseEuroAmount(firstMatch[1]);
    if (amount != null) {
      rows.push({
        visa_type: "VFS hizmet bedeli (ilk biyometrik başvuru)",
        amount,
        currency: "EUR",
      });
    }
  }

  const secondMatch =
    html.match(/ise <strong>\s*(\d+(?:[.,]\d+)?)\s*€/i) ??
    html.match(/and a (\d+(?:[.,]\d+)?) Euro fee[\s\S]{0,120}?biometric data to while applying/i);

  if (secondMatch) {
    const amount = parseEuroAmount(secondMatch[1]);
    if (amount != null) {
      rows.push({
        visa_type: "VFS hizmet bedeli (biyometri daha önce alınmış)",
        amount,
        currency: "EUR",
      });
    }
  }

  return rows;
}

/** VFS Latvia/Turkey — one-pager (turist Schengen). */
export const vfsLatviaTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsLatviaTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsLatviaTurkeyFeeSnapshot,
        parser_version: `${vfsLatviaTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsLatviaTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 5 ? 0.9 : 0.75,
    };
  },
};

export { vfsLatviaTurkeyFeeSnapshot };
