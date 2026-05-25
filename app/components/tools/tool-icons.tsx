import type { ComponentType } from "react";
import {
  IconChart,
  IconClipboard,
  IconCode,
  IconCoins,
  IconFile,
  IconWallet,
} from "@/app/components/home/HomeIcons";

export const TOOL_ICON_MAP = {
  chart: IconChart,
  file: IconFile,
  coins: IconCoins,
  clipboard: IconClipboard,
  wallet: IconWallet,
  code: IconCode,
} as const;

export type ToolIconKey = keyof typeof TOOL_ICON_MAP;

export function ToolIcon({ name, className }: { name: ToolIconKey; className?: string }) {
  const Icon: ComponentType<{ className?: string }> = TOOL_ICON_MAP[name];
  return <Icon className={className} />;
}
