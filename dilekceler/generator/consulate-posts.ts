import type { ConsulateCountry } from "./consulates";
import { getNativePostOverride } from "./consulate-posts-native";
import type { LetterLang } from "./types";

export type BasvuruMerkezi = "ankara" | "istanbul";

export type PostKind = "buyukelcilik" | "baskonsolosluk" | "fahri";

type PostAddress = { kind: PostKind; tr: string; en: string };

/** Ankara: büyükelçilik; İstanbul: başkonsolosluk (Portekiz: fahri konsolosluk). */
export const COUNTRY_POSTS: Record<
  ConsulateCountry,
  { ankara: PostAddress; istanbul: PostAddress }
> = {
  ABD: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Amerika Birleşik Devletleri\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of the United States of America\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Amerika Birleşik Devletleri\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "U.S. Consulate General\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Almanya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Almanya Federal Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of the Federal Republic of Germany\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Almanya Federal Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of the Federal Republic of Germany\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Fransa: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Fransa Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of France\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Fransa Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of France\nVisa Section\nIstanbul, Türkiye",
    },
  },
  İtalya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "İtalya Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Italy\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "İtalya Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Italy\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Hollanda: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Hollanda Krallığı\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of the Kingdom of the Netherlands\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Hollanda Krallığı\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of the Kingdom of the Netherlands\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Belçika: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Belçika Krallığı\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of the Kingdom of Belgium\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Belçika Krallığı\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of the Kingdom of Belgium\nVisa Section\nIstanbul, Türkiye",
    },
  },
  İspanya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "İspanya Krallığı\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Spain\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "İspanya Krallığı\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Spain\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Portekiz: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Portekiz Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Portugal\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "fahri",
      tr: "Portekiz Cumhuriyeti\nİstanbul Fahri Konsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Honorary Consulate of Portugal\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Yunanistan: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Yunanistan Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Greece\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Yunanistan Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Greece\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Avusturya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Avusturya Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Austria\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Avusturya Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Austria\nVisa Section\nIstanbul, Türkiye",
    },
  },
  İsviçre: {
    ankara: {
      kind: "buyukelcilik",
      tr: "İsviçre Konfederasyonu\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Switzerland\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "İsviçre Konfederasyonu\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Switzerland\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Polonya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Polonya Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of the Republic of Poland\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Polonya Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of the Republic of Poland\nVisa Section\nIstanbul, Türkiye",
    },
  },
  İngiltere: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Büyük Britanya ve Kuzey İrlanda Birleşik Krallığı\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "British Embassy\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Büyük Britanya ve Kuzey İrlanda Birleşik Krallığı\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "British Consulate General\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Norveç: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Norveç Krallığı\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Royal Norwegian Embassy\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Norveç Krallığı\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Royal Norwegian Consulate General\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Danimarka: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Danimarka Krallığı\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Royal Danish Embassy\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Danimarka Krallığı\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Royal Danish Consulate General\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Finlandiya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Finlandiya Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Finland\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Finlandiya Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Finland\nVisa Section\nIstanbul, Türkiye",
    },
  },
  İsveç: {
    ankara: {
      kind: "buyukelcilik",
      tr: "İsveç Krallığı\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Sweden\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "İsveç Krallığı\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Sweden\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Çekya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Çek Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of the Czech Republic\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Çek Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of the Czech Republic\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Macaristan: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Macaristan Cumhuriyeti\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Hungary\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Macaristan Cumhuriyeti\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Hungary\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Japonya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Japonya\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Japan\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Japonya\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Japan\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Kanada: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Kanada\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Canada\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Kanada\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Canada\nVisa Section\nIstanbul, Türkiye",
    },
  },
  Avustralya: {
    ankara: {
      kind: "buyukelcilik",
      tr: "Avustralya\nAnkara Büyükelçiliği\nVize Birimi\nAnkara, Türkiye",
      en: "Embassy of Australia\nVisa Section\nAnkara, Türkiye",
    },
    istanbul: {
      kind: "baskonsolosluk",
      tr: "Avustralya\nİstanbul Başkonsolosluğu\nVize Birimi\nİstanbul, Türkiye",
      en: "Consulate General of Australia\nVisa Section\nIstanbul, Türkiye",
    },
  },
};

/** Schengen başvurularında çoğunlukla İstanbul; diğerlerinde Ankara varsayılan. */
export function defaultBasvuruMerkezi(country: string): BasvuruMerkezi {
  const posts = COUNTRY_POSTS[country as ConsulateCountry];
  if (!posts) return "istanbul";
  const preferAnkara = ["İngiltere", "Norveç", "Danimarka", "Finlandiya", "İsveç", "Macaristan", "Japonya", "Kanada", "Avustralya"];
  return preferAnkara.includes(country) ? "ankara" : "istanbul";
}

function basePostText(
  post: PostAddress,
  lang: LetterLang,
): string {
  if (lang === "tr") return post.tr;
  if (lang === "en") return post.en;
  return post.en;
}

export function getConsulateAddress(
  country: string,
  lang: LetterLang,
  merkez: BasvuruMerkezi,
): string[] {
  const posts = COUNTRY_POSTS[country as ConsulateCountry];
  const nativeOverride = getNativePostOverride(country, merkez, lang);

  let text: string;
  if (nativeOverride) {
    text = nativeOverride;
  } else if (posts) {
    text = basePostText(posts[merkez], lang);
  } else {
    text =
      lang === "en" || lang !== "tr"
        ? `${country} — Visa Section\n${merkez === "ankara" ? "Ankara" : "Istanbul"}, Türkiye`
        : `${country} — Vize Birimi\n${merkez === "ankara" ? "Ankara" : "İstanbul"}, Türkiye`;
  }
  return text.split("\n");
}
