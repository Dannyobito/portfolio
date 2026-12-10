import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import {
  ThemeProvider,
  themeInitScript,
} from "@/components/providers/ThemeProvider";
import { DockNav } from "@/components/layout/DockNav";
import { Footer } from "@/components/layout/Footer";
import { NinjaScrollbar } from "@/components/layout/NinjaScrollbar";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { CursorRing } from "@/components/effects/CursorRing";
import { CommandPaletteHost } from "@/components/palette/CommandPaletteHost";
import { ShadowClones } from "@/components/jutsu/ShadowClones";
import { FlyingRaijin } from "@/components/jutsu/FlyingRaijin";
import { AnalyticsTracker } from "@/components/analytics/AnalyticsTracker";
import { buildPaletteIndex } from "@/lib/palette-index";
import { site, socials } from "@/data/site";
import "./globals.css";

/** Structured data so search engines see a person, not just a page. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}/images/profile.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
};

/* Only the weights the UI uses (body 400, font-bold 700, font-black 900), as
   WOFF2 subsets of the OTF sources (Latin, punctuation, arrows) — ~21 KB each
   instead of ~65 KB, and next/font preloads every one. */
const nexa = localFont({
  src: [
    {
      path: "../../public/fonts/nexa/NexaBook.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/nexa/NexaBold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/nexa/NexaBlack.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-nexa",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "frontend engineer",
    "fullstack engineer",
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Lagos",
  ],
  authors: [{ name: site.fullName }],
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
};

/* Browser chrome (mobile address bar) follows the OS scheme; the two values
   are the themes' --bg tokens. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efe4" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b10" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const paletteIndex = await buildPaletteIndex();

  return (
    // data-scroll-behavior: Next 16 only makes route changes jump instantly to
    // the top (instead of smooth-scrolling up the whole page) when asked to.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${nexa.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      {/* Extensions (Grammarly etc.) stamp attributes on <body> before hydration. */}
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <ThemeProvider>
          <AnalyticsTracker />
          <Preloader />
          <DockNav />
          <NinjaScrollbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
          <CursorRing />
          <CommandPaletteHost entries={paletteIndex} />
          <ShadowClones />
          <FlyingRaijin />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
