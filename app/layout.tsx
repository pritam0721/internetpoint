import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/fira-sans-extra-condensed/latin-800.css";
// Each file loads Bengali or Latin glyphs only when the page actually uses them.
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/hind-siliguri/700.css";
import "@fontsource-variable/anek-bangla/wdth.css";
import "./globals.css";
import { business } from "@/data/content";
import { DetailProvider } from "@/components/Detail";
import { Footer } from "@/components/Footer";
import { LanguageProvider, langBootScript } from "@/components/Language";
import { MobileActionBar } from "@/components/MobileActionBar";
import { MotionProvider } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";

const title = "Internet Point, Baral Villa | Hasnabad-Taki Digital Service Center";
const description =
  "PAN card, passport, form fill up, land records, money transfer, train and flight tickets, printing and mobile accessories. 10+ years serving Hasnabad-Taki.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#050708", viewportFit: "cover", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  slogan: business.tagline,
  telephone: "+919311557991",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address,
    addressLocality: "Hasnabad",
    addressRegion: "West Bengal",
    postalCode: "743426",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 22.5692459, longitude: 88.916696 },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
      </head>
      <body>
        <LanguageProvider>
          <MotionProvider>
            <DetailProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <MobileActionBar />
            </DetailProvider>
          </MotionProvider>
        </LanguageProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
