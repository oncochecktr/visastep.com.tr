import type { LongTermFormPack } from "./types";
import atRwrPlusSpouse from "./austria/form-rwr-plus-spouse.json";
import chSemSpouse from "./switzerland/form-sem-spouse.json";
import beVowSpouse from "./belgium/form-vow-spouse.json";
import fr11436Spouse from "./france/form-cerfa-11436-spouse.json";
import nl9511Family from "./netherlands/form-9511-family.json";

/** Ülke + rota → resmi form paketi */
export const longTermFormPacks: Partial<
  Record<string, Partial<Record<string, LongTermFormPack>>>
> = {
  nl: {
    family_mvv_9511: nl9511Family as LongTermFormPack,
  },
  fr: {
    family_ofii_11436: fr11436Spouse as LongTermFormPack,
  },
  be: {
    family_vow_d: beVowSpouse as LongTermFormPack,
  },
  at: {
    family_rwr_plus_at: atRwrPlusSpouse as LongTermFormPack,
  },
  ch: {
    family_sem_ch: chSemSpouse as LongTermFormPack,
  },
};

export function getLongTermFormPack(
  countryCode: string,
  routeType: string,
): LongTermFormPack | null {
  return longTermFormPacks[countryCode]?.[routeType] ?? null;
}

export type { LongTermFormPack, LongTermFormField, LongTermFormStep } from "./types";
export {
  NETHERLANDS_LONG_TERM_CATEGORIES,
  getNetherlandsLongTermCategory,
  netherlandsLongTermCategoryPath,
} from "./netherlands/categories";
export type { NetherlandsLongTermCategory } from "./netherlands/categories";
export {
  FRANCE_LONG_TERM_CATEGORIES,
  getFranceLongTermCategory,
  franceLongTermCategoryPath,
} from "./france/categories";
export type { FranceLongTermCategory } from "./france/categories";
export {
  BELGIUM_LONG_TERM_CATEGORIES,
  getBelgiumLongTermCategory,
  belgiumLongTermCategoryPath,
} from "./belgium/categories";
export type { BelgiumLongTermCategory } from "./belgium/categories";
export {
  AUSTRIA_LONG_TERM_CATEGORIES,
  getAustriaLongTermCategory,
  austriaLongTermCategoryPath,
} from "./austria/categories";
export type { AustriaLongTermCategory } from "./austria/categories";
export {
  SWITZERLAND_LONG_TERM_CATEGORIES,
  getSwitzerlandLongTermCategory,
  switzerlandLongTermCategoryPath,
} from "./switzerland/categories";
export type { SwitzerlandLongTermCategory } from "./switzerland/categories";
