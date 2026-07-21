import schengenFormsEn from "@/locales/tools/schengen-forms-en.json";
import schengenFormsRu from "@/locales/tools/schengen-forms-ru.json";
import schengenFormsTr from "@/locales/tools/schengen-forms-tr.json";
import type { Locale } from "@/lib/locales/home";
import {
  CHANNEL_LABELS_TR,
  VERIFICATION_LABELS_TR,
  type SchengenFormChannel,
  type SchengenFormVerification,
} from "@/lib/visa-data/schengen/official-forms";

export type SchengenOfficialFormsPageCopy = typeof schengenFormsTr & {
  channelLabels: Record<SchengenFormChannel, string>;
  verificationLabels: Record<SchengenFormVerification, string>;
};

const CHANNEL_EN: Record<SchengenFormChannel, string> = {
  online_required: "Online required",
  offline_ok: "PDF / offline OK",
  hybrid: "Hybrid",
};

const CHANNEL_RU: Record<SchengenFormChannel, string> = {
  online_required: "Только онлайн",
  offline_ok: "PDF / офлайн",
  hybrid: "Смешанный",
};

const VERIFICATION_EN: Record<SchengenFormVerification, string> = {
  verified: "Official source verified",
  partial: "Partial — centre OK; form link pending",
  pending: "Pending verification",
};

const VERIFICATION_RU: Record<SchengenFormVerification, string> = {
  verified: "Источник проверен",
  partial: "Частично — центр; форма уточняется",
  pending: "Ожидает проверки",
};

export const schengenOfficialFormsPageCopy: Record<Locale, SchengenOfficialFormsPageCopy> = {
  tr: { ...schengenFormsTr, channelLabels: CHANNEL_LABELS_TR, verificationLabels: VERIFICATION_LABELS_TR },
  en: { ...schengenFormsEn, channelLabels: CHANNEL_EN, verificationLabels: VERIFICATION_EN },
  ru: { ...schengenFormsRu, channelLabels: CHANNEL_RU, verificationLabels: VERIFICATION_RU },
};
