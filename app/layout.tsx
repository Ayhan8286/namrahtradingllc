import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import Script from "next/script";
import "./globals.css";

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
  title: "Namrah Trading LLC | Industrial Machinery & Fleet Sourcing GCC",
  description: "Executive machinery trading, fleet procurement, and logistics sourcing for the Dubai and Saudi Arabian industrial landscape. Precision engineering for the Middle East.",
  keywords: ["Machinery Trading Dubai", "Fleet Sourcing Saudi Arabia", "Industrial Equipment UAE", "Namrah Trading", "GCC Logistics"],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Namrah Trading LLC | Premium GCC Sourcing",
    description: "The Executive Standard for Industrial Machinery Trading in Dubai & Riyadh.",
    url: "https://namrahtradingllc.com",
    siteName: "Namrah Trading",
    locale: "en_US",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full antialiased`}
    >
      <head>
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
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground tracking-tight">
        {children}
      </body>
    </html>
  );
}
