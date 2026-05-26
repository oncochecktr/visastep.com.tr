"use client";

import { FAIR_DB_NAME, FAIR_DB_VERSION } from "../constants";
import type { CountryCacheMeta, FairCountryCode, FairDetail, FairListItem } from "../types";

const STORE_META = "meta";
const STORE_LISTS = "lists";
const STORE_DETAILS = "details";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(FAIR_DB_NAME, FAIR_DB_VERSION);
    req.onerror = () => reject(req.error ?? new Error("indexedDB open failed"));
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_META)) db.createObjectStore(STORE_META);
      if (!db.objectStoreNames.contains(STORE_LISTS)) db.createObjectStore(STORE_LISTS);
      if (!db.objectStoreNames.contains(STORE_DETAILS)) db.createObjectStore(STORE_DETAILS);
    };
    req.onsuccess = () => resolve(req.result);
  });
}

function txStore<T>(
  storeName: string,
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const request = fn(store);
        request.onsuccess = () => resolve(request.result as T);
        request.onerror = () => reject(request.error ?? new Error("indexedDB request failed"));
        tx.oncomplete = () => db.close();
        tx.onerror = () => reject(tx.error ?? new Error("indexedDB transaction failed"));
      }),
  );
}

export async function getCountryMeta(country: FairCountryCode): Promise<CountryCacheMeta | null> {
  return txStore<CountryCacheMeta | undefined>(STORE_META, "readonly", (s) => s.get(country)).then(
    (v) => v ?? null,
  );
}

export async function setCountryMeta(meta: CountryCacheMeta): Promise<void> {
  await txStore(STORE_META, "readwrite", (s) => s.put(meta, meta.country));
}

export async function getCountryList(country: FairCountryCode): Promise<FairListItem[] | null> {
  return txStore<FairListItem[] | undefined>(STORE_LISTS, "readonly", (s) => s.get(country)).then(
    (v) => v ?? null,
  );
}

export async function setCountryList(country: FairCountryCode, items: FairListItem[]): Promise<void> {
  await txStore(STORE_LISTS, "readwrite", (s) => s.put(items, country));
}

export async function getFairDetail(
  country: FairCountryCode,
  id: string,
): Promise<FairDetail | null> {
  const key = `${country}:${id}`;
  return txStore<FairDetail | undefined>(STORE_DETAILS, "readonly", (s) => s.get(key)).then(
    (v) => v ?? null,
  );
}

export async function setFairDetail(detail: FairDetail): Promise<void> {
  const key = `${detail.country}:${detail.id}`;
  await txStore(STORE_DETAILS, "readwrite", (s) => s.put(detail, key));
}
