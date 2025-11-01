import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  metadataBase: new URL("https://cleanscape.co.zw"),
  title: {
    default: "CleanScape Zimbabwe | Professional Cleaning Services",
    template: "%s | CleanScape Zimbabwe",
  },
  description:
    "Professional cleaning services in Zimbabwe. Move-in/out cleaning, events, university dorm cleaning, trash removal, and laundry services. Trusted by students and homeowners.",
  keywords: [
    "cleaning services Zimbabwe",
    "professional cleaners",
    "move in cleaning",
    "move out cleaning",
    "University of Zimbabwe cleaning",
    "dorm cleaning",
    "event cleaning",
    "trash removal",
    "laundry services",
    "residential cleaning",
    "commercial cleaning",
  ],
  authors: [{ name: "CleanScape Zimbabwe" }],
  creator: "CleanScape Zimbabwe",
  publisher: "CleanScape Zimbabwe",
  openGraph: {
    type: "website",
    locale: "en_ZW",
    url: "https://cleanscape.co.zw",
    siteName: "CleanScape Zimbabwe",
    title: "CleanScape Zimbabwe | Professional Cleaning Services",
    description:
      "Professional cleaning services in Zimbabwe. Move-in/out cleaning, events, university dorm cleaning, trash removal, and laundry services.",
    images: [
      {
        url: "/images/cleanscape-logo.jpg",
        width: 1200,
        height: 630,
        alt: "CleanScape Zimbabwe Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CleanScape Zimbabwe | Professional Cleaning Services",
    description:
      "Professional cleaning services in Zimbabwe. Move-in/out cleaning, events, university dorm cleaning, trash removal, and laundry services.",
    images: ["/images/cleanscape-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          {children}
          <Footer />
          <WhatsAppFloat />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
