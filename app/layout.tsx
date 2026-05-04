import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CheckCircle2 } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://namrahtradingllc.com"),
  title: {
    default: "Namrah Trading LLC | Fleet, Trading & Investment Services in Saudi Arabia",
    template: "%s | Namrah Trading LLC"
  },
  description: "Saudi-licensed fleet leasing, vehicle and machinery trading, MISA-licensed foreign investment, and REGA-licensed real estate advisory. SAR 30M capital, 700+ unit fleet.",
  alternates: {
    canonical: '/',
    languages: {
      'en': 'https://namrahtradingllc.com/',
      'ar': 'https://namrahtradingllc.com/ar/',
      'x-default': 'https://namrahtradingllc.com/',
    },
  },
  openGraph: {
    title: "Namrah Trading LLC | Fleet Leasing & Investment Services Saudi Arabia",
    description: "Saudi-licensed fleet leasing, vehicle and machinery trading, MISA-licensed foreign investment, and REGA-licensed real estate advisory. SAR 30M capital.",
    url: "https://namrahtradingllc.com",
    siteName: "Namrah Trading LLC",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://namrahtradingllc.com/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Namrah Trading LLC - Fleet & Investment Services",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Namrah Trading LLC | Fleet Leasing & Investment Services Saudi Arabia",
    description: "Saudi-licensed fleet leasing, vehicle and machinery trading, MISA-licensed foreign investment, and REGA-licensed real estate advisory. SAR 30M capital.",
    images: ["https://namrahtradingllc.com/assets/og-image.jpg"],
  },
  verification: {
    google: "REPLACE_WITH_VERIFICATION_TOKEN",
    other: {
      "msvalidate.01": "REPLACE_WITH_BING_TOKEN",
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Namrah Trading LLC",
  "alternateName": "شركة نمره للتجارة",
  "url": "https://namrahtradingllc.com",
  "logo": "https://namrahtradingllc.com/assets/logo.png",
  "description": "Saudi-licensed integrated fleet, trading, and investment services company in Riyadh.",
  "foundingDate": "2024-10",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2829 Al Madinah Al Munawarah Road, Al Faisaliyah District",
    "addressLocality": "Riyadh",
    "postalCode": "12891",
    "addressCountry": "SA"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+966503022438",
    "contactType": "customer service",
    "email": "shahzad@namrahtrading.com",
    "availableLanguage": ["English", "Arabic"]
  },
  "identifier": [
    {"@type": "PropertyValue", "name": "Commercial Registration", "value": "1009119360"},
    {"@type": "PropertyValue", "name": "VAT Number", "value": "312602386700003"},
    {"@type": "PropertyValue", "name": "Unified National Number", "value": "7042155528"}
  ],
  "sameAs": [
    "https://www.linkedin.com/company/namrah-trading-llc",
    "https://wa.me/966503022438"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta charSet="UTF-8" />
        {/* Google Analytics 4 - replace with actual tracking ID */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-M2NY837NJ2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-M2NY837NJ2');
          `}
        </Script>
        {/* Google Tag Manager placeholder */}
        {/* <Script id="gtm" strategy="afterInteractive">{`...`}</Script> */}
        
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body 
        className="min-h-full flex flex-col bg-background text-foreground tracking-tight"
        suppressHydrationWarning
      >

        <GlassNavbar />
        
        <div className="flex-grow pt-24 md:pt-32">
          {children}
        </div>

        {/* Global Trust Strip */}
        <div className="w-full bg-gold/10 border-y border-gold/20 py-4 px-6 overflow-hidden relative z-20">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-xs md:text-sm font-medium text-gold">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} /> Verified Saudi LLC
            </div>
            <span className="hidden md:block opacity-50">•</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} /> CR 1009119360
            </div>
            <span className="hidden md:block opacity-50">•</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} /> VAT 312602386700003
            </div>
            <span className="hidden md:block opacity-50">•</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} /> MISA Licensed
            </div>
            <span className="hidden md:block opacity-50">•</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} /> REGA Licensed
            </div>
            <span className="hidden md:block opacity-50">•</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} /> SAR 30M Registered Capital
            </div>
          </div>
        </div>

        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
