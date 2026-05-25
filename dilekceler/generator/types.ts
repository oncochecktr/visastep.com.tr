export type LetterLang = "tr" | "en" | "de" | "es" | "it" | "fr" | "nl" | "pt";

export type OutputLang = LetterLang | "both";

export type UyrukTipi = "tc" | "diger";

export type MeslekDurumu =
  | "calisan"
  | "sirketSahibi"
  | "emekli"
  | "ogrenci"
  | "issiz"
  | "evHanimi";

export type BasvuruMerkezi = "ankara" | "istanbul";

/** Başvuru sahibi dilekçesinde masrafları kim karşılar */
export type MasrafKarsilayan = "sahsi" | "sirketim" | "davetEden";

/** Şirket izin yazısında masrafları kim karşılar */
export type SirketMasrafKarsilayan = "kenisi" | "sirketimiz" | "davetSirket" | "davetAkraba";

export type BelgeTur = "iyiNiyet" | "sirketIzin";

export type GeneratorFormValues = {
  adSoyad: string;
  pasaportNo: string;
  telefon: string;
  eposta: string;
  uyrukTipi: UyrukTipi;
  uyrukMetin: string;
  meslek: MeslekDurumu;
  sirketAdi: string;
  pozisyon: string;
  seyahatBaslangic: string;
  seyahatBitis: string;
  ulke: string;
  basvuruMerkezi: BasvuruMerkezi;
  mektupTarihi: string;
  ekNot: string;
  davetKurum: string;
  toplantiKonusu: string;
  masrafKarsilayan: MasrafKarsilayan;
  yakinAdi: string;
  yakinlik: string;
  yakinAdres: string;
  etkinlikAdi: string;
  universiteAdi: string;
  programAdi: string;
  kabulTarihi: string;
  programBaslangic: string;
  calismaBaslangic: string;
  maasBelirt: "evet" | "hayir";
  maasTutar: string;
  sirketAdres: string;
  sirketTel: string;
  yetkiliAdi: string;
  yetkiliPozisyon: string;
  sirketMasrafKarsilayan: SirketMasrafKarsilayan;
  /** evet = şirketin kendi antetli kağıdı; dijital üst bilgi gösterilmez */
  sirketAntetliKagit: "evet" | "hayir";
};

export type GeneratorUiState = {
  belge: BelgeTur;
  amac: Amac;
  dil: OutputLang;
};

export type Letterhead = {
  company: string;
  info: string;
};

export type LetterDocument = {
  lang: LetterLang;
  /** Önizleme/yazdırma: üstte antetli kağıt için boş alan */
  ownLetterheadPaper?: boolean;
  letterhead?: Letterhead;
  toLines: string[];
  date: string;
  salutation: string;
  paragraphs: string[];
  contactLines: string[];
  closing: string;
  signerName: string;
  signerPosition?: string;
};

export type Amac = "turistik" | "ticari" | "aile" | "kulturel" | "ogrenci";
export type DocType = "dilekce";
