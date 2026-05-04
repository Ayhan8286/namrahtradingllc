import { Metadata } from "next";
import Script from "next/script";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Namrah Trading LLC | Fleet Leasing & Investment Services Saudi Arabia",
  description: "Saudi-licensed fleet leasing, vehicle and machinery trading, MISA-licensed foreign investment, and REGA-licensed real estate advisory. SAR 30M capital, 700+ unit fleet, fully verified Riyadh-based partner.",
  alternates: {
    canonical: "https://namrahtradingllc.com/",
  },
  openGraph: {
    title: "Namrah Trading LLC | Fleet Leasing & Investment Services Saudi Arabia",
    description: "Saudi-licensed fleet leasing, vehicle and machinery trading, MISA-licensed foreign investment, and REGA-licensed real estate advisory. SAR 30M capital, 700+ unit fleet, fully verified Riyadh-based partner.",
    url: "https://namrahtradingllc.com",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://namrahtradingllc.com"
    }
  ]
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Namrah Trading LLC",
  "image": "https://namrahtradingllc.com/assets/og-image.jpg",
  "@id": "https://namrahtradingllc.com",
  "url": "https://namrahtradingllc.com",
  "telephone": "+966503022438",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2829 Al Madinah Al Munawarah Road, Al Faisaliyah District",
    "addressLocality": "Riyadh",
    "postalCode": "12891",
    "addressCountry": "SA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 24.6877,
    "longitude": 46.7219
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday"
    ],
    "opens": "08:00",
    "closes": "18:00"
  },
  "sameAs": [
    "https://wa.me/966503022438"
  ]
};

export default function Home() {
  return (
    <>
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <HomeClient />
    </>
  );
}
