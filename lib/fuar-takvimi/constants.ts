import type { FairCountryCode } from "./types";

export const FAIR_DB_NAME = "visastep-fuar-takvimi";
export const FAIR_DB_VERSION = 1;

export const FAIR_MANIFEST_URL = "/data/fairs/manifest.json";

export const FAIR_PROFILE_STORAGE_KEY = "visastep-fuar-lead-profile-v1";
export const FAIR_BOOKMARKS_STORAGE_KEY = "visastep-fuar-bookmarks-v1";
export const FAIR_UNLOCKED_STORAGE_KEY = "visastep-fuar-unlocked-v1";

/** Günde en fazla bir manuel liste güncellemesi */
export const FAIR_REFRESH_COOLDOWN_MS = 24 * 60 * 60 * 1000;

export const ACTIVE_FAIR_COUNTRIES: FairCountryCode[] = ["de", "fr", "nl"];

export const ALL_FAIR_COUNTRIES: FairCountryCode[] = ["de", "fr", "nl"];

export function fairDetailUrl(country: FairCountryCode, id: string, version = "v1") {
  return `/data/fairs/${country}/details/${id}.json`;
}

export function fairListUrl(country: FairCountryCode, version: string) {
  return `/data/fairs/${country}/list.${version}.json`;
}
