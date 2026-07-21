export type UzunDonemCountrySlug =
  | "abd"
  | "ispanya"
  | "cekya"
  | "polonya"
  | "italya"
  | "portekiz"
  | "norvec"
  | "danimarka"
  | "isvec"
  | "finlandiya"
  | "izlanda"
  | "macaristan"
  | "yunanistan"
  | "hirvatistan"
  | "slovakya"
  | "slovenya"
  | "estonya"
  | "letonya"
  | "litvanya"
  | "malta"
  | "luksemburg"
  | "kuzey-makedonya"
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
    slug: "abd",
    name: "ABD",
    code: "us",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "ispanya",
    name: "İspanya",
    code: "es",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "cekya",
    name: "Çekya",
    code: "cz",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "polonya",
    name: "Polonya",
    code: "pl",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "italya",
    name: "İtalya",
    code: "it",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "portekiz",
    name: "Portekiz",
    code: "pt",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "norvec",
    name: "Norveç",
    code: "no",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "danimarka",
    name: "Danimarka",
    code: "dk",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "isvec",
    name: "İsveç",
    code: "se",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "finlandiya",
    name: "Finlandiya",
    code: "fi",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "izlanda",
    name: "İzlanda",
    code: "is",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "macaristan",
    name: "Macaristan",
    code: "hu",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "yunanistan",
    name: "Yunanistan",
    code: "gr",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "hirvatistan",
    name: "Hırvatistan",
    code: "hr",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "slovakya",
    name: "Slovakya",
    code: "sk",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "slovenya",
    name: "Slovenya",
    code: "si",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "estonya",
    name: "Estonya",
    code: "ee",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "letonya",
    name: "Letonya",
    code: "lv",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "litvanya",
    name: "Litvanya",
    code: "lt",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "malta",
    name: "Malta",
    code: "mt",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "luksemburg",
    name: "Lüksemburg",
    code: "lu",
    familyTestAvailable: false,
    workTestAvailable: true,
  },
  {
    slug: "kuzey-makedonya",
    name: "Kuzey Makedonya",
    code: "mk",
    familyTestAvailable: false,
    workTestAvailable: true,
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

/** Başvuru süreci — çalışma izni yol haritası */
export function uzunDonemWorkPermitRoadmapPath(slug: UzunDonemCountrySlug): string {
  return `/basvuru/uzun-donem/${slug}/calisma-izni`;
}

export const UZUN_DONEM_WORK_PERMIT_ROADMAP_COUNTRIES = UZUN_DONEM_COUNTRIES.filter(
  (c) => c.workTestAvailable,
);

export const DEGERLENDIRME_PATHS = {
  hub: "/degerlendirme",
  schengen: "/degerlendirme/schengen",
  uzunDonem: "/degerlendirme/uzun-donem",
} as const;
