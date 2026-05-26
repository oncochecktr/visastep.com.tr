"use client";

import { FAIR_BOOKMARKS_STORAGE_KEY } from "../constants";
import type { FairCountryCode } from "../types";

export type FairBookmark = {
  id: string;
  country: FairCountryCode;
  title: string;
  savedAt: string;
};

function readBookmarks(): FairBookmark[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAIR_BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as FairBookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBookmarks(items: FairBookmark[]) {
  localStorage.setItem(FAIR_BOOKMARKS_STORAGE_KEY, JSON.stringify(items));
}

export function getBookmarks(): FairBookmark[] {
  return readBookmarks().sort((a, b) => b.savedAt.localeCompare(a.savedAt));
}

export function isBookmarked(id: string): boolean {
  return readBookmarks().some((b) => b.id === id);
}

export function removeBookmark(id: string): void {
  writeBookmarks(readBookmarks().filter((b) => b.id !== id));
}

export function toggleBookmark(entry: Omit<FairBookmark, "savedAt">): boolean {
  const list = readBookmarks();
  const idx = list.findIndex((b) => b.id === entry.id);
  if (idx >= 0) {
    list.splice(idx, 1);
    writeBookmarks(list);
    return false;
  }
  list.unshift({ ...entry, savedAt: new Date().toISOString() });
  writeBookmarks(list);
  return true;
}
