const SOCIAL_ENV_KEYS = [
  "NEXT_PUBLIC_SOCIAL_LINKEDIN",
  "NEXT_PUBLIC_SOCIAL_INSTAGRAM",
  "NEXT_PUBLIC_SOCIAL_X",
  "NEXT_PUBLIC_SOCIAL_FACEBOOK",
  "NEXT_PUBLIC_SOCIAL_YOUTUBE",
] as const;

/** Tam URL (https://…) beklenir; boş veya geçersiz olanlar atlanır. */
export function getSocialSameAs(): string[] {
  const out: string[] = [];
  for (const key of SOCIAL_ENV_KEYS) {
    const raw = process.env[key]?.trim();
    if (!raw) continue;
    try {
      void new URL(raw);
      out.push(raw);
    } catch {
      /* atla */
    }
  }
  return out;
}
