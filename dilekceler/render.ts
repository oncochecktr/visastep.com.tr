import type { DilekceTemplate } from "./types";

const PLACEHOLDER = /\{\{(\w+)\}\}/g;

export function renderDilekceBody(template: DilekceTemplate, values: Record<string, string>): string {
  return template.body.replace(PLACEHOLDER, (_, key: string) => {
    const v = values[key]?.trim();
    return v ?? "";
  });
}

export function emptyValuesFromTemplate(template: DilekceTemplate): Record<string, string> {
  return Object.fromEntries(template.fields.map((f) => [f.key, ""]));
}

export function mergeWithSample(template: DilekceTemplate, partial?: Record<string, string>): Record<string, string> {
  return { ...template.sampleValues, ...partial };
}
