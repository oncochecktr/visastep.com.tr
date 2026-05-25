import type { ConsulateCountry } from "./consulates";
import type { BasvuruMerkezi } from "./consulate-posts";
import type { LetterLang } from "./types";

type NativeOverrides = Partial<Record<LetterLang, string>>;

const NATIVE: Partial<
  Record<ConsulateCountry, { ankara: NativeOverrides; istanbul: NativeOverrides }>
> = {
  Almanya: {
    ankara: {
      de: "Botschaft der Bundesrepublik Deutschland\nVisumabteilung\nAnkara, Türkei",
    },
    istanbul: {
      de: "Generalkonsulat der Bundesrepublik Deutschland\nVisumabteilung\nIstanbul, Türkei",
    },
  },
  Avusturya: {
    ankara: { de: "Österreichische Botschaft\nVisumabteilung\nAnkara, Türkei" },
    istanbul: { de: "Österreichisches Generalkonsulat\nVisumabteilung\nIstanbul, Türkei" },
  },
  İsviçre: {
    ankara: { de: "Schweizerische Botschaft\nVisumabteilung\nAnkara, Türkei" },
    istanbul: { de: "Schweizerisches Generalkonsulat\nVisumabteilung\nIstanbul, Türkei" },
  },
  İspanya: {
    ankara: {
      es: "Embajada de España\nSección de Visados\nAnkara, Turquía",
    },
    istanbul: {
      es: "Consulado General de España\nSección de Visados\nEstambul, Turquía",
    },
  },
  İtalya: {
    ankara: {
      it: "Ambasciata d'Italia\nUfficio Visti\nAnkara, Turchia",
    },
    istanbul: {
      it: "Consolato Generale d'Italia\nUfficio Visti\nIstanbul, Turchia",
    },
  },
  Fransa: {
    ankara: {
      fr: "Ambassade de France\nService des Visas\nAnkara, Turquie",
    },
    istanbul: {
      fr: "Consulat Général de France\nService des Visas\nIstanbul, Turquie",
    },
  },
  Hollanda: {
    ankara: {
      nl: "Nederlandse Ambassade\nVisumafdeling\nAnkara, Turkije",
    },
    istanbul: {
      nl: "Nederlands Consulaat-Generaal\nVisumafdeling\nIstanbul, Turkije",
    },
  },
  Portekiz: {
    ankara: {
      pt: "Embaixada de Portugal\nSecção de Vistos\nAnkara, Turquia",
    },
    istanbul: {
      pt: "Consulado Honorário de Portugal\nSecção de Vistos\nIstambul, Turquia",
    },
  },
  Belçika: {
    ankara: {
      fr: "Ambassade de Belgique\nService des Visas\nAnkara, Turquie",
    },
    istanbul: {
      fr: "Consulat Général de Belgique\nService des Visas\nIstanbul, Turquie",
    },
  },
};

export function getNativePostOverride(
  country: string,
  merkez: BasvuruMerkezi,
  lang: LetterLang,
): string | undefined {
  return NATIVE[country as ConsulateCountry]?.[merkez]?.[lang];
}
