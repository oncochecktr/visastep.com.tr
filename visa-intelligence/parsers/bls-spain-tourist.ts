import type { FeeParser, ParseContext, ParseResult } from "./types";

function stripTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseUsdAmount(raw: string): number | null {
  const match = /(\d+(?:[.,]\d+)?)\s*USD/i.exec(raw);
  if (!match) return null;
  const value = Number.parseFloat(match[1].replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function shortenLabel(text: string, max = 72): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1)}…`;
}

/** BLS Spain tourist visa fee tab — istanbul/…/tourist_type_visa.php */
export const blsSpainTouristFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    const rows: ParseResult["rows"] = [];

    const sectionMatch = html.match(/<h4>\s*Vize Ücretleri\s*<\/h4>[\s\S]*?<table[\s\S]*?<\/table>/i);
    if (sectionMatch) {
      const table = sectionMatch[0];
      const trBlocks = [...table.matchAll(/<tr[\s\S]*?<\/tr>/gi)].map((m) => m[0]);

      if (trBlocks.length >= 2) {
        const headerCells = [...trBlocks[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) =>
          stripTags(m[1]),
        );
        const valueCells = [...trBlocks[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => stripTags(m[1]));

        for (let i = 0; i < valueCells.length; i++) {
          const amount = parseUsdAmount(valueCells[i]);
          if (amount == null) continue;

          const header = headerCells[i] ?? `Kalem ${i + 1}`;
          let visa_type: string;

          if (/YETİŞKİN|YETISKIN/i.test(header)) {
            visa_type = "Yetişkin — Turist vizesi";
          } else if (/6\s*İLA\s*12|6-12|ÇOCUK/i.test(header)) {
            visa_type = "6–12 yaş — Turist vizesi";
          } else if (/Albania|Armenia|Ukraine|Macedonia/i.test(header)) {
            visa_type = `Yetişkin — Belirtilen ülkeler vatandaşı (${shortenLabel(header, 48)})`;
          } else {
            visa_type = shortenLabel(header);
          }

          rows.push({ visa_type, amount, currency: "USD" });
        }
      }
    }

    const serviceFeeMatch = html.match(/(\d+)\s*USD\s*hizmet\s*har[cç][ıi]/i);
    if (serviceFeeMatch) {
      rows.push({
        visa_type: "BLS hizmet harcı (başvuru başına)",
        amount: Number.parseInt(serviceFeeMatch[1], 10),
        currency: "USD",
      });
    }

    const confidence = rows.length >= 3 ? 0.9 : rows.length > 0 ? 0.6 : 0;

    return {
      rows,
      parser_version: `${blsSpainTouristFeesParser.version}+${context.source.id}`,
      confidence,
    };
  },
};
