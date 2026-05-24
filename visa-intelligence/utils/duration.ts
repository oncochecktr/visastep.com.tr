const UNIT_MS = {
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
} as const;

/** "6h", "30m", "24h", "1d" → milliseconds */
export function parseDuration(value: string): number {
  const match = /^(\d+)([mhd])$/.exec(value.trim());
  if (!match) return 6 * UNIT_MS.h;
  const amount = Number.parseInt(match[1], 10);
  const unit = match[2] as keyof typeof UNIT_MS;
  return amount * UNIT_MS[unit];
}

export function isoNow(): string {
  return new Date().toISOString();
}
