export type UzunDonemCountrySlug =
  | "ispanya"
  | "almanya"
  | "hollanda"
  | "belcika"
  | "fransa"
  | "avusturya"
  | "isvicre";

export type UzunDonemTestKind = "aile-birlesimi" | "calisma-izni";

export type UzunDonemCountry = {
  slug: UzunDonemCountrySlug;
  name: string;
  /** ISO-style code for future data packs */
  code: string;
  familyTestAvailable: boolean;
  workTestAvailable: boolean;
};

export const UZUN_DONEM_COUNTRIES: UzunDonemCountry[] = [
  {
    slug: "ispanya",
    name: "İspanya",
    code: "es",
    familyTestAvailable: false,
    workTestAvailable: false,
  },
  {
    slug: "almanya",
    name: "Almanya",
    code: "de",
    familyTestAvailable: true,
    workTestAvailable: true,
  },
  {
    slug: "hollanda",
    name: "Hollanda",
    code: "nl",
    familyTestAvailable: true,
    workTestAvailable: true,
  },
  {
    slug: "belcika",
    name: "Belçika",
    code: "be",
    familyTestAvailable: true,
    workTestAvailable: true,
  },
  {
    slug: "fransa",
    name: "Fransa",
    code: "fr",
    familyTestAvailable: true,
    workTestAvailable: true,
  },
  {
    slug: "avusturya",
    name: "Avusturya",
    code: "at",
    familyTestAvailable: true,
    workTestAvailable: true,
  },
  {
    slug: "isvicre",
    name: "İsviçre",
    code: "ch",
    familyTestAvailable: true,
    workTestAvailable: true,
  },
];

export function getUzunDonemCountry(
  slug: string,
): UzunDonemCountry | undefined {
  return UZUN_DONEM_COUNTRIES.find((c) => c.slug === slug);
}

export function uzunDonemCountryPath(slug: UzunDonemCountrySlug): string {
  return `/degerlendirme/uzun-donem/${slug}`;
}

export function uzunDonemTestPath(
  slug: UzunDonemCountrySlug,
  kind: UzunDonemTestKind,
): string {
  return `${uzunDonemCountryPath(slug)}/${kind}`;
}

export const DEGERLENDIRME_PATHS = {
  hub: "/degerlendirme",
  schengen: "/degerlendirme/schengen",
  uzunDonem: "/degerlendirme/uzun-donem",
} as const;
