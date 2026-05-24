import { vfsFinlandTurkeyFeeSnapshot } from "../domains/fees/seeds/vfs-finland-turkey";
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
    /Schengen Vizesi \(12 yaş[\s\S]{0,200}?EUR 90/i.test(html) ||
    /Schengen visa \(age 12 years[\s\S]{0,200}?EUR 90/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — standart harç (12+ yaş)", amount: 90, currency: "EUR" });
  }

  if (
    /6-11 yaş[\s\S]{0,200}?EUR 45/i.test(html) ||
    /6[\s–-]11[\s\S]{0,200}?EUR 45/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 6–11 yaş", amount: 45, currency: "EUR" });
  }

  if (
    /0-6 yaş[\s\S]{0,200}?EUR 0/i.test(html) ||
    /0 to 6 years[\s\S]{0,200}?EUR 0/i.test(html)
  ) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  } else if (rows.some((row) => row.visa_type.startsWith("Schengen — standart"))) {
    rows.push({ visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" });
  }

  if (
    /listelenen[\s\S]{0,2000}?EUR 35/i.test(html) ||
    /Arnavutluk[\s\S]{0,2000}?EUR 35/i.test(html) ||
    /Albania[\s\S]{0,2000}?EUR 35/i.test(html)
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
    html.match(/VFS Servis[^<]{0,80}?<\/td>[\s\S]{0,200}?>(\d+(?:[.,]\d+)?)</i) ??
    html.match(/VFS Service fee[\s\S]{0,200}?>(\d+(?:[.,]\d+)?)</i);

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

/** VFS Finland/Turkey — one-pager. */
export const vfsFinlandTurkeyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${vfsFinlandTurkeyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeRows(html), ...parseServiceCharge(html)];

    if (rows.length === 0) {
      return {
        rows: vfsFinlandTurkeyFeeSnapshot,
        parser_version: `${vfsFinlandTurkeyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${vfsFinlandTurkeyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { vfsFinlandTurkeyFeeSnapshot };
