const VERSION = 1;

export type RoadmapProgress = {
  version: number;
  checked: Record<string, boolean>;
  updatedAt: string;
};

export function loadRoadmapProgress(storageKey: string): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as RoadmapProgress | Record<string, boolean>;
    if ("checked" in parsed && parsed.checked && typeof parsed.checked === "object") {
      return parsed.checked;
    }
    if (typeof parsed === "object" && !("version" in parsed)) {
      return parsed as Record<string, boolean>;
    }
  } catch {
    /* ignore */
  }
  return {};
}

export function saveRoadmapProgress(storageKey: string, checked: Record<string, boolean>): void {
  if (typeof window === "undefined") return;
  const payload: RoadmapProgress = {
    version: VERSION,
    checked,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(storageKey, JSON.stringify(payload));
}

export function roadmapStorageKey(countryCode: string): string {
  return `visastep-roadmap-v${VERSION}-${countryCode}`;
}
