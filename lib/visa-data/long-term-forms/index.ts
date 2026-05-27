import type { LongTermFormPack } from "./types";
import nl9511Family from "./netherlands/form-9511-family.json";

/** Ülke + rota → resmi form paketi */
export const longTermFormPacks: Partial<
  Record<string, Partial<Record<string, LongTermFormPack>>>
> = {
  nl: {
    family_mvv_9511: nl9511Family as LongTermFormPack,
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
