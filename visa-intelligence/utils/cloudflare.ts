export function isCloudflareBlocked(html: string): boolean {
  return (
    /Attention Required!\s*\|\s*Cloudflare/i.test(html) ||
    /cf-error-details/i.test(html) ||
    /you have been blocked/i.test(html) ||
    /cdn-cgi\/challenge-platform/i.test(html) ||
    /Just a moment/i.test(html) ||
    /cf-browser-verification/i.test(html)
  );
}

export function resolveFetchUrls(source: {
  official_url: string;
  fetch_url?: string;
  fetch_urls?: string[];
}): string[] {
  if (source.fetch_urls?.length) return source.fetch_urls;
  if (source.fetch_url) return [source.fetch_url];
  return [source.official_url];
}
