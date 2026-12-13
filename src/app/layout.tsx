import type { Metadata } from "next";
import { DM_Sans, Fraunces, IBM_Plex_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { contact } from "@/data/contact";
import { siteMeta } from "@/data/content";
import "./globals.css";

const display = Fraunces({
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

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

const metadataBase = new URL(
  process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://hala-radosc.vercel.app",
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
        url: "/images/hero-event.webp",
        width: 2560,
        height: 1707,
        alt: "Hala Radość — przestrzeń eventowa wypełniona gośćmi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.defaultTitle,
    description: siteMeta.defaultDescription,
    images: ["/images/hero-event.webp"],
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
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
