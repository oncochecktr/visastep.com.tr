export type ConnectorType = "html" | "json" | "pdf";

export type IntelligenceDomain = "fees";

export type SnapshotFeeRow = {
  visa_type: string;
  amount: number;
  currency: string;
};

export type SourceDefinition = {
  id: string;
  country: string;
  domain: IntelligenceDomain;
  connector: ConnectorType;
  parser: string;
  refresh_interval: string;
  stale_tolerance: string;
  official_url: string;
  /** Cloudflare vb. engelde alternatif fetch URL (kullanıcıya official_url gösterilir). */
  fetch_url?: string;
  /** Sırayla denenecek fetch URL listesi — ilki başarılı olana kadar. */
  fetch_urls?: string[];
  source_name: string;
  enabled?: boolean;
  max_retries?: number;
  cooldown_on_fail?: string;
  /** Cloudflare / fetch başarısız olunca kullanılacak resmi snapshot. */
  snapshot?: SnapshotFeeRow[];
};
