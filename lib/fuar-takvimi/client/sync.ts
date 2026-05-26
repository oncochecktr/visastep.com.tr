"use client";

import { FAIR_MANIFEST_URL, fairDetailUrl, fairListUrl } from "../constants";
import { canRefreshList } from "../storage/cache-policy";
import {
  getCountryList,
  getCountryMeta,
  getFairDetail,
  setCountryList,
  setCountryMeta,
  setFairDetail,
} from "../storage/indexed-db";
import type {
  CountryCacheMeta,
  FairCountryCode,
  FairDetail,
  FairListBundle,
  FairListItem,
  FairManifest,
} from "../types";

export type SyncListResult =
  | { status: "cached"; items: FairListItem[]; meta: CountryCacheMeta }
  | { status: "downloaded"; items: FairListItem[]; meta: CountryCacheMeta }
  | { status: "cooldown"; items: FairListItem[]; meta: CountryCacheMeta; nextRefreshAt: string }
  | { status: "inactive" }
  | { status: "error"; message: string };

export async function fetchManifest(): Promise<FairManifest> {
  const res = await fetch(FAIR_MANIFEST_URL, { cache: "no-store" });
  if (!res.ok) throw new Error(`manifest HTTP ${res.status}`);
  return res.json() as Promise<FairManifest>;
}

export async function syncCountryList(
  country: FairCountryCode,
  options?: { force?: boolean },
): Promise<SyncListResult> {
  try {
    const manifest = await fetchManifest();
    const entry = manifest.countries[country];
    if (!entry?.active || !entry.listPath) {
      return { status: "inactive" };
    }

    const cachedMeta = await getCountryMeta(country);
    const cachedList = await getCountryList(country);

    if (cachedList && cachedMeta && !options?.force) {
      return { status: "cached", items: cachedList, meta: cachedMeta };
    }

    if (options?.force && cachedMeta && !canRefreshList(cachedMeta.syncedAt)) {
      return {
        status: "cooldown",
        items: cachedList ?? [],
        meta: cachedMeta,
        nextRefreshAt: new Date(
          Date.parse(cachedMeta.syncedAt) + 24 * 60 * 60 * 1000,
        ).toISOString(),
      };
    }

    const listUrl = fairListUrl(country, entry.version);
    const res = await fetch(listUrl);
    if (!res.ok) throw new Error(`list HTTP ${res.status}`);
    const bundle = (await res.json()) as FairListBundle;

    const meta: CountryCacheMeta = {
      country,
      version: entry.version,
      checksum: entry.checksum ?? "",
      syncedAt: new Date().toISOString(),
      recordCount: bundle.fairs.length,
    };

    await setCountryList(country, bundle.fairs);
    await setCountryMeta(meta);

    return { status: "downloaded", items: bundle.fairs, meta };
  } catch (err) {
    const cachedList = await getCountryList(country);
    const cachedMeta = await getCountryMeta(country);
    if (cachedList && cachedMeta) {
      return { status: "cached", items: cachedList, meta: cachedMeta };
    }
    return {
      status: "error",
      message: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function loadFairDetail(
  country: FairCountryCode,
  id: string,
): Promise<FairDetail> {
  const cached = await getFairDetail(country, id);
  if (cached) return cached;

  const res = await fetch(fairDetailUrl(country, id));
  if (!res.ok) throw new Error(`detail HTTP ${res.status}`);
  const detail = (await res.json()) as FairDetail;
  await setFairDetail(detail);
  return detail;
}
