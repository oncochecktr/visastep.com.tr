import type { DilekceCategoryId } from "../types";
import { defaultBasvuruMerkezi } from "./consulate-posts";
import type {
  Amac,
  BelgeTur,
  GeneratorFormValues,
  GeneratorUiState,
  MeslekDurumu,
  OutputLang,
} from "./types";

export function defaultFormValues(): GeneratorFormValues {
  const today = new Date().toISOString().split("T")[0] ?? "";
  const ulke = "Almanya";
  return {
    adSoyad: "",
    pasaportNo: "",
    telefon: "",
    eposta: "",
    uyrukTipi: "tc",
    uyrukMetin: "",
    meslek: "calisan",
    sirketAdi: "",
    pozisyon: "",
    seyahatBaslangic: "",
    seyahatBitis: "",
    ulke,
    basvuruMerkezi: defaultBasvuruMerkezi(ulke),
    mektupTarihi: today,
    ekNot: "",
    davetKurum: "",
    toplantiKonusu: "",
    masrafKarsilayan: "sirketim",
    yakinAdi: "",
    yakinlik: "Kardeş",
    yakinAdres: "",
    etkinlikAdi: "",
    universiteAdi: "",
    programAdi: "",
    kabulTarihi: "",
    programBaslangic: "",
    calismaBaslangic: "",
    maasBelirt: "hayir",
    maasTutar: "",
    sirketAdres: "",
    sirketTel: "",
    yetkiliAdi: "",
    yetkiliPozisyon: "",
    sirketMasrafKarsilayan: "sirketimiz",
    sirketAntetliKagit: "evet",
  };
}

export function isSirketIzin(ui: GeneratorUiState): boolean {
  return ui.belge === "sirketIzin";
}

export function meslekShowsCompany(meslek: MeslekDurumu): boolean {
  return meslek === "calisan" || meslek === "sirketSahibi";
}

export function showTicariFields(ui: GeneratorUiState): boolean {
  return ui.amac === "ticari";
}

export function showAileFields(ui: GeneratorUiState): boolean {
  return ui.amac === "aile";
}

export function showKulturelFields(ui: GeneratorUiState): boolean {
  return ui.amac === "kulturel";
}

export function showOgrenciFields(ui: GeneratorUiState): boolean {
  return ui.amac === "ogrenci";
}

const CATEGORY_TO_AMAC: Record<DilekceCategoryId, Amac> = {
  turistik: "turistik",
  ticari: "ticari",
  "aile-ziyareti": "aile",
  kulturel: "kulturel",
  ogrenci: "ogrenci",
};

export function parseAmacParam(value: string | undefined): Amac | undefined {
  if (!value) return undefined;
  if (value === "aile-ziyareti") return "aile";
  const valid: Amac[] = ["turistik", "ticari", "aile", "kulturel", "ogrenci"];
  return valid.includes(value as Amac) ? (value as Amac) : CATEGORY_TO_AMAC[value as DilekceCategoryId];
}

export function parseBelgeParam(value: string | undefined): BelgeTur | undefined {
  if (value === "sirket" || value === "sirket-izin" || value === "sirketIzin") return "sirketIzin";
  if (value === "iyiNiyet" || value === "dilekce") return "iyiNiyet";
  return undefined;
}

/** @deprecated use parseBelgeParam */
export function parseDocTypeParam(value: string | undefined): BelgeTur | undefined {
  return parseBelgeParam(value);
}

const OUTPUT_LANGS: OutputLang[] = ["tr", "en", "both", "de", "es", "it", "fr", "nl", "pt"];

export function parseOutputLangParam(value: string | undefined): OutputLang | undefined {
  if (value && OUTPUT_LANGS.includes(value as OutputLang)) return value as OutputLang;
  return undefined;
}

export function amacFromCategorySlug(slug: string): Amac | undefined {
  return CATEGORY_TO_AMAC[slug as DilekceCategoryId];
}

export function amacFromTemplateId(id: string): Amac | undefined {
  const TEMPLATE_ID_TO_AMAC: Record<string, Amac> = {
    "schengen-turistik-kaplama": "turistik",
    "schengen-ticari-davet": "ticari",
    "schengen-aile-ziyareti": "aile",
    "schengen-kulturel-etkinlik": "kulturel",
    "schengen-ogrenci-motivasyon": "ogrenci",
  };
  return TEMPLATE_ID_TO_AMAC[id];
}

export function initialUiState(
  amac?: Amac,
  belge?: BelgeTur,
  dil?: OutputLang,
): GeneratorUiState {
  return {
    belge: belge ?? "iyiNiyet",
    amac: amac ?? "turistik",
    dil: dil ?? "tr",
  };
}
