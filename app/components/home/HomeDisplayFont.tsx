import { Plus_Jakarta_Sans } from "next/font/google";

/**
 * Ana sayfa tipografi denemesi.
 * Intro (Fontfabric) ticari lisans gerektirir — projede kullanılmaz.
 * Plus Jakarta Sans: SIL OFL 1.1, Google Fonts — ticari kullanım serbest.
 */
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "optional",
  preload: true,
  adjustFontFallback: true,
});

export function HomeDisplayFont({ children }: { children: React.ReactNode }) {
  return <div className={`${plusJakarta.variable} ${plusJakarta.className}`}>{children}</div>;
}
