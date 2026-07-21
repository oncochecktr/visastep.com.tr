/** Sayfa H1 — SEO audit önerisi ≤70 karakter */
export function displayHeading(text: string, max = 70): string {
  const clean = text.trim();
  if (clean.length <= max) return clean;

  let cut = clean.slice(0, max - 1).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > Math.floor(max * 0.55)) {
    cut = cut.slice(0, lastSpace);
  }
  return `${cut}…`;
}
