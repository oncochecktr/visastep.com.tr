import https from "node:https";

export type ConnectorResult = {
  body: string;
  contentType: string;
  fetchedAt: string;
};

const DEFAULT_HEADERS = {
  "User-Agent": "VisaStep-Intelligence/1.0 (+https://www.visastep.com.tr)",
  Accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
};

/** Geçersiz TLS sertifikası olan resmi kaynaklar (yalnızca bilinen hostlar). */
const TLS_INSECURE_HOSTS = new Set(["blsslovakiavisa.com"]);

function isTlsInsecureHost(url: string): boolean {
  try {
    return TLS_INSECURE_HOSTS.has(new URL(url).hostname);
  } catch {
    return false;
  }
}

function fetchHtmlInsecure(url: string, timeoutMs: number): Promise<ConnectorResult> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      { rejectUnauthorized: false, headers: DEFAULT_HEADERS, timeout: timeoutMs },
      (res) => {
        if (res.statusCode && res.statusCode >= 400) {
          reject(new Error(`HTTP ${res.statusCode} for ${url}`));
          res.resume();
          return;
        }

        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            body: Buffer.concat(chunks).toString("utf8"),
            contentType: String(res.headers["content-type"] ?? "text/html"),
            fetchedAt: new Date().toISOString(),
          });
        });
      },
    );

    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy();
      reject(new Error(`Timeout for ${url}`));
    });
  });
}

export async function fetchHtml(url: string, timeoutMs = 15_000): Promise<ConnectorResult> {
  if (isTlsInsecureHost(url)) {
    return fetchHtmlInsecure(url, timeoutMs);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: DEFAULT_HEADERS,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }

    const body = await res.text();
    return {
      body,
      contentType: res.headers.get("content-type") ?? "text/html",
      fetchedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchHtmlWithFallback(
  urls: string[],
  timeoutMs = 15_000,
): Promise<ConnectorResult & { url: string }> {
  let lastError: Error | undefined;

  for (const url of urls) {
    try {
      const result = await fetchHtml(url, timeoutMs);
      return { ...result, url };
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }

  throw lastError ?? new Error("All fetch URLs failed");
}

export async function fetchJson<T>(url: string, timeoutMs = 15_000): Promise<{ data: T; fetchedAt: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: DEFAULT_HEADERS,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} for ${url}`);
    }

    const data = (await res.json()) as T;
    return { data, fetchedAt: new Date().toISOString() };
  } finally {
    clearTimeout(timer);
  }
}
