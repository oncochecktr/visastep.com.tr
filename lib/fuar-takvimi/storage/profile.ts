"use client";

import { FAIR_PROFILE_STORAGE_KEY, FAIR_UNLOCKED_STORAGE_KEY } from "../constants";
import type { FairLeadProfile } from "../types";

function readJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getLeadProfile(): FairLeadProfile | null {
  return readJson<FairLeadProfile>(FAIR_PROFILE_STORAGE_KEY);
}

export function saveLeadProfile(profile: Omit<FairLeadProfile, "savedAt">): FairLeadProfile {
  const next: FairLeadProfile = { ...profile, savedAt: new Date().toISOString() };
  writeJson(FAIR_PROFILE_STORAGE_KEY, next);
  return next;
}

export function getUnlockedFairIds(): string[] {
  return readJson<string[]>(FAIR_UNLOCKED_STORAGE_KEY) ?? [];
}

export function isFairUnlocked(fairId: string): boolean {
  return getUnlockedFairIds().includes(fairId);
}

export function markFairUnlocked(fairId: string) {
  const ids = new Set(getUnlockedFairIds());
  ids.add(fairId);
  writeJson(FAIR_UNLOCKED_STORAGE_KEY, [...ids]);
}
