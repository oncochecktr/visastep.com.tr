import type { Hedef, Istihdam } from "./form-types";

export const ISTIHDAM_TXT: Record<Istihdam, string> = {
  calisan: "maaşlı çalışan",
  serbest: "serbest meslek sahibi",
  emekli: "emekli",
  ogrenci: "öğrenci",
  issiz: "şu an işsiz",
};

export const HEDEF_TXT: Record<Hedef, string> = {
  schengen_genel: "Schengen",
  almanya: "Almanya",
  fransa: "Fransa",
  italya: "İtalya",
  hollanda: "Hollanda",
  abd: "ABD",
  abd_f1: "ABD (öğrenci)",
  ingiltere: "İngiltere",
  kanada: "Kanada",
};
