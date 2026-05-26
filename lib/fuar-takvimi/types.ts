export type FairCountryCode = "de" | "fr" | "nl";

export type FairListItem = {
  id: string;
  country: FairCountryCode;
  title: string;
  city: string | null;
  date: string | null;
  sector: string | null;
  searchText: string;
};

export type FairDetail = {
  id: string;
  country: FairCountryCode;
  title: string;
  city: string | null;
  date: string | null;
  venue: string | null;
  cycle: string | null;
  sector: string | null;
  sectors: string[];
  summary: string | null;
  tel: string | null;
  email: string | null;
  firma_adi: string | null;
  adres: string | null;
  detailUrl: string | null;
  organizer: FairContactBlock | null;
  venue_contact: FairContactBlock | null;
  extra: {
    description: string | null;
    audience: string | null;
    official_website: string | null;
  } | null;
};

export type FairContactBlock = {
  firma_adi: string | null;
  adres: string | null;
  tel: string | null;
  fax?: string | null;
  email: string | null;
  website?: string | null;
};

export type FairCountryManifestEntry = {
  country: FairCountryCode;
  version: string;
  active: boolean;
  comingSoon?: boolean;
  label: string;
  labelTr: string;
  recordCount: number;
  listPath: string | null;
  checksum: string | null;
  gzipKb?: number;
  listGzipKb?: number;
  estimatedMemoryKb?: number;
};

export type FairManifest = {
  schemaVersion: number;
  builtAt: string;
  countries: Record<FairCountryCode, FairCountryManifestEntry>;
};

export type FairListBundle = {
  version: string;
  country: FairCountryCode;
  fairs: FairListItem[];
};

export type CountryCacheMeta = {
  country: FairCountryCode;
  version: string;
  checksum: string;
  syncedAt: string;
  recordCount: number;
};

export type FairLeadProfile = {
  firstName: string;
  lastName: string;
  email: string;
  savedAt: string;
};

export type FairLeadPayload = {
  firstName: string;
  lastName: string;
  email: string;
  country: FairCountryCode;
  fairId: string;
  fairTitle: string;
};

export type FairFilters = {
  city?: string;
  sector?: string;
  month?: string;
  query?: string;
};
