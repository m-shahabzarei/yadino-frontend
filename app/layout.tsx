import type {Metadata} from "next";
import localFont from "next/font/local";

import {faMessages} from "@/messages/fa";
import {AppProviders} from "@/providers/app-providers";
import {getSiteUrl, siteConfig} from "@/lib/site";
import "./globals.css";

const vazir = localFont({
  src: [
    {path: "../public/fonts/Vazir-Thin.woff2", weight: "100", style: "normal"},
    {path: "../public/fonts/Vazir-Light.woff2", weight: "300", style: "normal"},
    {path: "../public/fonts/Vazir.woff2", weight: "400", style: "normal"},
    {path: "../public/fonts/Vazir-Medium.woff2", weight: "500", style: "normal"},
    {path: "../public/fonts/Vazir-Bold.woff2", weight: "700", style: "normal"},
  ],
  variable: "--font-vazir",
  display: "swap",
});

const metadataBase = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: metadataBase ? new URL(metadataBase) : undefined,
  title: {
    default: `${siteConfig.name} | پلتفرم هوش مصنوعی آموزشی`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  category: "education",
  creator: siteConfig.name,
  keywords: [...siteConfig.keywords],
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${siteConfig.name} | پلتفرم هوش مصنوعی آموزشی`,
    description: siteConfig.description,
    locale: "fa_IR",
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | پلتفرم هوش مصنوعی آموزشی`,
    description: siteConfig.description,
  },
  alternates: {
    languages: {
      fa: "/",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.locale} dir={siteConfig.direction} suppressHydrationWarning>
      <body className={`${vazir.variable} font-sans antialiased`}>
        <AppProviders locale={siteConfig.locale} messages={faMessages}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
