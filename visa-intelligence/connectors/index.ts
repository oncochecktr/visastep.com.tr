import type { ConnectorType } from "../models/source-definition";
import { fetchHtml, fetchHtmlWithFallback } from "./html-connector";

export type RawFetchResult = {
  body: string;
  contentType: string;
  fetchedAt: string;
};

export async function connect(type: ConnectorType, url: string | string[]): Promise<RawFetchResult> {
  switch (type) {
    case "html":
      if (Array.isArray(url)) {
        const result = await fetchHtmlWithFallback(url);
        return result;
      }
      return fetchHtml(url);
    case "json":
      throw new Error("JSON connector not implemented yet");
    case "pdf":
      throw new Error("PDF connector not implemented yet");
    default:
      throw new Error(`Unknown connector: ${type satisfies never}`);
  }
}
