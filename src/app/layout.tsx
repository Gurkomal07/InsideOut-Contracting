import type { Metadata } from "next"
import { Fraunces, Outfit } from "next/font/google"

import { JsonLd } from "@/components/json-ld"
import { PageTransition } from "@/components/page-transition"
import { RevealOnScroll } from "@/components/reveal-on-scroll"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { serviceAreas } from "@/data/areas"
import { services } from "@/data/services"
import { siteGraph } from "@/lib/schema"
import { getSiteUrl, site } from "@/lib/site"

import "./globals.css"

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-family",
})

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-family",
})

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Edmonton Fences, Decks, Basements & Yards",
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  category: "home services",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: true,
    email: false,
    address: false,
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: site.name,
    title: `${site.name} | Edmonton exteriors and renovations`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 pb-28 text-slate-900 md:pb-0">
        <noscript>
          <style>{`.reveal{animation:none!important;opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <JsonLd data={siteGraph()} />
        <SiteHeader
          services={services.map((service) => ({
            href: service.href,
            slug: service.slug,
            name: service.name,
            cardText: service.cardText,
            icon: service.icon,
          }))}
          areas={serviceAreas.map((area) => ({ href: area.href, slug: area.slug, name: area.name }))}
        />
        <PageTransition>{children}</PageTransition>
        <RevealOnScroll />
        <SiteFooter />
      </body>
    </html>
  )
}
