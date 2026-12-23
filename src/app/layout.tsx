import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { CmsContentProvider } from "@/components/cms/CmsContentProvider";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { localeBootScript } from "@/components/i18n/locale-boot-script";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/seo/JsonLd";
import { contact } from "@/data/contact";
import { siteMeta } from "@/data/content";
import "./globals.css";

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

const metadataBase = new URL(
  process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : contact.siteUrl,
);

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: siteMeta.defaultTitle,
    template: `%s | ${siteMeta.siteName}`,
  },
  description: siteMeta.defaultDescription,
  keywords: [...siteMeta.keywords],
  authors: [{ name: "Hala Radość" }],
  openGraph: {
    type: "website",
    locale: siteMeta.locale,
    url: contact.siteUrl,
    siteName: siteMeta.siteName,
    title: siteMeta.defaultTitle,
    description: siteMeta.defaultDescription,
    images: [
      {
        url: "/images/og-hala-radosc.jpg",
        width: 1200,
        height: 630,
        alt: "Hala Radość — przestrzeń eventowa w Stoczni Cesarskiej",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.defaultTitle,
    description: siteMeta.defaultDescription,
    images: ["/images/og-hala-radosc.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <CmsContentProvider>
          <LanguageProvider>
            <JsonLd />
            <SiteChrome>{children}</SiteChrome>
          </LanguageProvider>
        </CmsContentProvider>
      </body>
    </html>
  );
}
