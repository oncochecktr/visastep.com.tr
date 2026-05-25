import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteJsonLd } from "@/app/components/SiteJsonLd";
import { VisaStepChrome } from "@/app/components/VisaStepChrome";
import { visastepBlockingPrefsScript } from "@/lib/visastep-prefs";
import { getSiteUrl } from "@/lib/site";
import { siteBrand, siteDescription, siteKeywords, siteOgImage, siteTitle } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
});

const site = getSiteUrl();
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: site,
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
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
    icon: [
      { url: "/icon", type: "image/png", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "512x512" }],
    shortcut: "/favicon.svg",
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
      className={`${inter.variable} ${inter.className} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <script
          id="visastep-blocking-prefs"
          dangerouslySetInnerHTML={{ __html: visastepBlockingPrefsScript }}
        />
        <SiteJsonLd />
        <VisaStepChrome>{children}</VisaStepChrome>
      </body>
    </html>
  );
}
