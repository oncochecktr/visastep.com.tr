export type FeeCurrency = "EUR" | "USD" | "GBP" | "TRY";

export type FetchStatus = "success" | "stale" | "failed";

export type SourceHealth = "healthy" | "degraded" | "offline";

export type FeeRecord = {
  country: string;
  visa_type: string;
  amount: number;
  currency: FeeCurrency;
  amount_try?: number;

  source_name: string;
  source_url: string;

  last_checked: string;

  verified: boolean;

  fetch_status: FetchStatus;

  source_health: SourceHealth;
};

export type FeesMeta = {
  fetched_at: string;
  cache_status: "fresh" | "stale" | "empty";
  source_count: number;
  record_count: number;
};

export type FeesResult = {
  records: FeeRecord[];
  meta: FeesMeta;
};
