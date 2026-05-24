import { homeCopy, type Locale } from "@/lib/locales/home";

export type FeeCountryRegion = "us" | "schengen";

export type FeeCountryItem = {
  id: string;
  region: FeeCountryRegion;
  label: string;
  center: string;
  centerUrl?: string;
};

export type FeeCountryCatalog = {
  us: FeeCountryItem;
  schengen: FeeCountryItem[];
  all: FeeCountryItem[];
};

export function getFeeCountryCatalog(locale: Locale): FeeCountryCatalog {
  const checklist = homeCopy[locale].checklist;
  const schengen = checklist.schengen;
  const order = checklist.schengenCountryOrder;

  const us: FeeCountryItem = {
    id: "us",
    region: "us",
    label: checklist.regionUs,
    center: "US Embassy / CGI Federal",
    centerUrl: "https://www.ustraveldocs.com/tr/tr/",
  };

  const schengenItems: FeeCountryItem[] = order.map((id) => {
    const country = schengen.countries[id];
    return {
      id,
      region: "schengen",
      label: country.label,
      center: country.center,
      centerUrl: "centerUrl" in country ? country.centerUrl : undefined,
    };
  });

  return {
    us,
    schengen: schengenItems,
    all: [us, ...schengenItems],
  };
}

export function findFeeCountry(catalog: FeeCountryCatalog, id: string): FeeCountryItem | undefined {
  return catalog.all.find((c) => c.id === id);
}
