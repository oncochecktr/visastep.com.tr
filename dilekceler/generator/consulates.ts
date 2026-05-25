import type { LetterLang } from "./types";

export type ConsulateAddress = { tr: string; en: string };

export const CONSULATE_COUNTRIES = [
  "ABD",
  "Almanya",
  "Fransa",
  "İtalya",
  "Hollanda",
  "Belçika",
  "İspanya",
  "Portekiz",
  "Yunanistan",
  "Avusturya",
  "İsviçre",
  "Polonya",
  "İngiltere",
  "Norveç",
  "Danimarka",
  "Finlandiya",
  "İsveç",
  "Çekya",
  "Macaristan",
  "Japonya",
  "Kanada",
  "Avustralya",
] as const;

export type ConsulateCountry = (typeof CONSULATE_COUNTRIES)[number];

export const konsolosluklar: Record<string, ConsulateAddress> = {
  ABD: {
    tr: "Amerika Birleşik Devletleri\nBüyükelçiliği\nVize Birimi\nİstanbul / Ankara",
    en: "Embassy of the United States of America\nVisa Section\nIstanbul / Ankara, Türkiye",
  },
  Almanya: {
    tr: "Almanya Federal Cumhuriyeti\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of the Federal Republic of Germany\nVisa Section\nIstanbul, Türkiye",
  },
  Fransa: {
    tr: "Fransa Cumhuriyeti\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of France\nVisa Section\nIstanbul, Türkiye",
  },
  İtalya: {
    tr: "İtalya Cumhuriyeti\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of Italy\nVisa Section\nIstanbul, Türkiye",
  },
  Hollanda: {
    tr: "Hollanda Krallığı\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of the Kingdom of the Netherlands\nVisa Section\nIstanbul, Türkiye",
  },
  Belçika: {
    tr: "Belçika Krallığı\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of the Kingdom of Belgium\nVisa Section\nIstanbul, Türkiye",
  },
  İspanya: {
    tr: "İspanya Krallığı\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of the Kingdom of Spain\nVisa Section\nIstanbul, Türkiye",
  },
  Portekiz: {
    tr: "Portekiz Cumhuriyeti\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of Portugal\nVisa Section\nIstanbul, Türkiye",
  },
  Yunanistan: {
    tr: "Yunanistan Cumhuriyeti\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of Greece\nVisa Section\nIstanbul, Türkiye",
  },
  Avusturya: {
    tr: "Avusturya Cumhuriyeti\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of Austria\nVisa Section\nIstanbul, Türkiye",
  },
  İsviçre: {
    tr: "İsviçre Konfederasyonu\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of Switzerland\nVisa Section\nIstanbul, Türkiye",
  },
  Polonya: {
    tr: "Polonya Cumhuriyeti\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of the Republic of Poland\nVisa Section\nIstanbul, Türkiye",
  },
  İngiltere: {
    tr: "Büyük Britanya ve Kuzey İrlanda\nBirleşik Krallığı Büyükelçiliği\nVize Birimi\nAnkara",
    en: "British Embassy\nVisa Section\nAnkara, Türkiye",
  },
  Norveç: {
    tr: "Norveç Krallığı\nBüyükelçiliği\nVize Birimi\nAnkara",
    en: "Royal Norwegian Embassy\nVisa Section\nAnkara, Türkiye",
  },
  Danimarka: {
    tr: "Danimarka Krallığı\nBüyükelçiliği\nVize Birimi\nAnkara",
    en: "Royal Danish Embassy\nVisa Section\nAnkara, Türkiye",
  },
  Finlandiya: {
    tr: "Finlandiya Cumhuriyeti\nBüyükelçiliği\nVize Birimi\nAnkara",
    en: "Embassy of Finland\nVisa Section\nAnkara, Türkiye",
  },
  İsveç: {
    tr: "İsveç Krallığı\nBüyükelçiliği\nVize Birimi\nAnkara",
    en: "Embassy of Sweden\nVisa Section\nAnkara, Türkiye",
  },
  Çekya: {
    tr: "Çek Cumhuriyeti\nBaşkonsolosluğu\nVize Birimi\nİstanbul",
    en: "Consulate General of the Czech Republic\nVisa Section\nIstanbul, Türkiye",
  },
  Macaristan: {
    tr: "Macaristan Cumhuriyeti\nBüyükelçiliği\nVize Birimi\nAnkara",
    en: "Embassy of Hungary\nVisa Section\nAnkara, Türkiye",
  },
  Japonya: {
    tr: "Japonya Büyükelçiliği\nVize Birimi\nAnkara",
    en: "Embassy of Japan\nVisa Section\nAnkara, Türkiye",
  },
  Kanada: {
    tr: "Kanada Büyükelçiliği\nVize Birimi\nAnkara",
    en: "Embassy of Canada\nVisa Section\nAnkara, Türkiye",
  },
  Avustralya: {
    tr: "Avustralya Büyükelçiliği\nVize Birimi\nAnkara",
    en: "Embassy of Australia\nVisa Section\nAnkara, Türkiye",
  },
};

export { defaultBasvuruMerkezi, getConsulateAddress } from "./consulate-posts";
export type { BasvuruMerkezi, PostKind } from "./consulate-posts";
