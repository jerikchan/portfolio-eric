import { LandingPageProvider } from "@/context/landing_page_context";
import { getSections } from "@/lib/constants";
import "./globals.css";

import Navigation from "@/components/navigation/lazy_nav_bar";
import type { Sections } from "@/components/navigation/nav_links";
import { baseURL } from "@/resources/config";
import { person } from "@/resources/content";
import LocaleDocument from '@/components/locale-document';
import SiteFooter from '@/components/site-footer';
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: true,
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: true,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseURL),
  title: {
    default: `${person.name} — ${person.role}`,
    template: `%s | ${person.name}`,
  },
  authors: [{ name: person.name, url: baseURL }],
  creator: person.name,
  publisher: person.name,
  category: "technology",
  robots: {
    follow: true,
    index: true,
    googleBot: {
      follow: true,
      index: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sectionItems: Sections = getSections('en').map(
    ({ id, label, path }) => ({ id, label, path }),
  );
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LandingPageProvider>
            <LocaleDocument />
            <Navigation sections={sectionItems} />
            {children}
          </LandingPageProvider>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}

