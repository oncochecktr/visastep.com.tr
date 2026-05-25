import { aileZiyareti } from "./aile-ziyareti";
import { kulturelEtkinlik } from "./kulturel-etkinlik";
import { ogrenciMotivasyon } from "./ogrenci-motivasyon";
import { ticariDavet } from "./ticari-davet";
import { turistikKaplama } from "./turistik-kaplama";
import type { DilekceCategoryId, DilekceTemplate } from "../types";

export const dilekceTemplates: DilekceTemplate[] = [
  turistikKaplama,
  ticariDavet,
  aileZiyareti,
  kulturelEtkinlik,
  ogrenciMotivasyon,
];

export function getTemplateById(id: string): DilekceTemplate | undefined {
  return dilekceTemplates.find((t) => t.id === id);
}

export function getTemplatesByCategory(categoryId: DilekceCategoryId): DilekceTemplate[] {
  return dilekceTemplates.filter((t) => t.categoryId === categoryId);
}
