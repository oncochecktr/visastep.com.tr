import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { SiteJsonLd } from "@/app/components/SiteJsonLd";
import { VisaStepChrome } from "@/app/components/VisaStepChrome";
import { visastepBlockingPrefsScript } from "@/lib/visastep-prefs";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteDescription, siteKeywords, siteOgImage, siteTitle } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

const site = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: site,
  title: {
    default: siteTitle,
    template: `%s | ${siteBrand}`,
  },
  description: siteDescription,
  keywords: [...siteKeywords],
  applicationName: siteBrand,
  authors: [{ name: siteBrand }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: site,
    siteName: siteBrand,
    title: siteTitle,
    description: siteDescription,
    images: [siteOgImage],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [siteOgImage.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <SiteJsonLd />
        <Script
          id="visastep-blocking-prefs"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: visastepBlockingPrefsScript }}
        />
        <VisaStepChrome>{children}</VisaStepChrome>
      </body>
    </html>
  );
}
