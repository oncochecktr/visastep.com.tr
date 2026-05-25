import { buildLetterParagraphs } from "./amac-bodies";
import { getConsulateAddress } from "./consulate-posts";
import { formatLetterDate } from "./format-date";
import { buildContactLines, LETTER_PHRASES } from "./letter-phrases";
import { buildSirketIzinDocument } from "./sirket-izin-body";
import type { Amac, GeneratorFormValues, GeneratorUiState, LetterDocument, LetterLang, OutputLang } from "./types";

function buildIyiNiyetDocument(
  ui: GeneratorUiState,
  v: GeneratorFormValues,
  lang: LetterLang,
): LetterDocument {
  const phrases = LETTER_PHRASES[lang];
  const tarih = formatLetterDate(v.mektupTarihi, lang);
  const toLines = getConsulateAddress(v.ulke, lang, v.basvuruMerkezi);
  const adDisplay = v.adSoyad || phrases.fullNameMissing;

  return {
    lang,
    toLines,
    date: tarih,
    salutation: phrases.salutation,
    paragraphs: buildLetterParagraphs(v, lang, ui.amac),
    contactLines: buildContactLines(v, lang),
    closing: phrases.closing,
    signerName: adDisplay,
  };
}

function buildSirketDocument(
  ui: GeneratorUiState,
  v: GeneratorFormValues,
  lang: LetterLang,
): LetterDocument {
  const draft = buildSirketIzinDocument(v, ui.amac, lang);
  const toLines = getConsulateAddress(v.ulke, lang, v.basvuruMerkezi);

  const ownPaper = v.sirketAntetliKagit === "evet";

  return {
    lang,
    ownLetterheadPaper: ownPaper,
    letterhead: ownPaper ? undefined : draft.letterhead,
    toLines,
    date: draft.date,
    salutation: draft.salutation,
    paragraphs: draft.paragraphs,
    contactLines: [],
    closing: draft.closing,
    signerName: draft.signerName,
    signerPosition: draft.signerPosition,
  };
}

export function buildLetterDocument(
  ui: GeneratorUiState,
  v: GeneratorFormValues,
  lang: LetterLang,
): LetterDocument {
  if (ui.belge === "sirketIzin") {
    return buildSirketDocument(ui, v, lang);
  }
  return buildIyiNiyetDocument(ui, v, lang);
}

export function buildAllDocuments(
  ui: GeneratorUiState,
  v: GeneratorFormValues,
): LetterDocument[] {
  if (ui.dil === "both") {
    return [buildLetterDocument(ui, v, "tr"), buildLetterDocument(ui, v, "en")];
  }
  return [buildLetterDocument(ui, v, ui.dil)];
}

export function getDocumentLabel(ui: GeneratorUiState, titles: Record<Amac, string>): string {
  return titles[ui.amac] ?? titles.turistik;
}

export function letterLangDisplayName(lang: LetterLang): string {
  const names: Record<LetterLang, string> = {
    tr: "Türkçe",
    en: "English",
    de: "Deutsch",
    es: "Español",
    it: "Italiano",
    fr: "Français",
    nl: "Nederlands",
    pt: "Português",
  };
  return names[lang];
}

export function isOutputLang(value: string): value is OutputLang {
  return ["tr", "en", "both", "de", "es", "it", "fr", "nl", "pt"].includes(value);
}
