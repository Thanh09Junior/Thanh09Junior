/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ArcticAtmosphere } from "@/components/ArcticAtmosphere";
import { IntroLoader } from "@/components/IntroLoader";
import { LofiSoundPanel } from "@/components/LofiSoundPanel";
import { PageTransitionShell } from "@/components/MotionPrimitives";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { THEME_INIT_SCRIPT } from "@/lib/security";
import { SITE_META, SITE_URL } from "@/lib/site-data";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
  style: ["italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_META.fullTitle,
    template: `%s | ${SITE_META.designation}`,
  },
  description: SITE_META.description,
  authors: [{ name: SITE_META.principalName, url: SITE_META.principalSiteUrl }],
  creator: SITE_META.principalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_META.designation,
    title: SITE_META.fullTitle,
    description: SITE_META.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.fullTitle,
    description: SITE_META.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          id="asto-theme-init"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="relative flex min-h-full flex-col bg-canvas text-ink-primary">
        <SmoothScrollProvider />
        <ArcticAtmosphere />
        <IntroLoader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-on"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <PageTransitionShell>{children}</PageTransitionShell>
        <SiteFooter />
        <LofiSoundPanel />
      </body>
    </html>
  );
}
