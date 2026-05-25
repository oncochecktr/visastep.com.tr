export type Istihdam = "calisan" | "serbest" | "ogrenci" | "emekli" | "issiz";
export type Medeni = "bekar" | "evli" | "evli_cocuklu" | "bosanmis";
export type Yas = "18-25" | "26-35" | "36-45" | "46-55" | "55+";
export type Gelir = "0" | "15000" | "30000" | "60000" | "100000";
export type Bakiye = "0" | "50000" | "150000" | "300000" | "500000";
export type GelirDuzen = "duzenli" | "duzensiz" | "elden" | "sezonluk";
export type Masraf = "kendim" | "sponsor" | "isveren";
export type Yurtdisi = "schengen" | "baska" | "ilk";
export type Ret = "yok" | "bir" | "iki" | "uc";
export type RetSebep = "bilinmiyor" | "mali" | "bag" | "evrak" | "tutarsiz" | "mulakat";
export type AktifVize = "yok" | "schengen" | "abd" | "uk";
export type Hedef =
  | "schengen_genel"
  | "almanya"
  | "fransa"
  | "italya"
  | "hollanda"
  | "abd"
  | "abd_f1"
  | "ingiltere"
  | "kanada";
export type Amac = "turistik" | "ticari" | "aile" | "ogrenci" | "kulturel";
export type Sure = "kisa" | "orta" | "uzun" | "cok_uzun";

export type AssessmentFormData = {
  istihdam: Istihdam;
  bag: string[];
  medeni: Medeni;
  yas: Yas;
  gelir: Gelir;
  bakiye: Bakiye;
  gelirDuzen: GelirDuzen;
  masraf: Masraf;
  yurtdisi: Yurtdisi;
  ret: Ret;
  retSebep: RetSebep;
  aktif: AktifVize;
  hedef: Hedef;
  amac: Amac;
  sure: Sure;
  belge: string[];
};

export type AssessmentSeverity = "GÜÇLÜ" | "MAKUL" | "RİSKLİ" | "KRİTİK";

export type AssessmentEngineResult = {
  score: number;
  sev: AssessmentSeverity;
  ozet: string;
  guclu: string[];
  risk: string[];
  eksik: string[];
  todo: string[];
  retAnaliz: string | null;
  retiKir: string[];
  senaryo: string;
};
