import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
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
  title: "Nmrah Trading LLC | Industrial Machinery & Fleet Sourcing GCC",
  description: "Executive machinery trading, fleet procurement, and logistics sourcing for the Dubai and Saudi Arabian industrial landscape. Precision engineering for the Middle East.",
  keywords: ["Machinery Trading Dubai", "Fleet Sourcing Saudi Arabia", "Industrial Equipment UAE", "Nmrah Trading", "GCC Logistics"],
  openGraph: {
    title: "Nmrah Trading LLC | Premium GCC Sourcing",
    description: "The Executive Standard for Industrial Machinery Trading in Dubai & Riyadh.",
    url: "https://nmrahtrading.com",
    siteName: "Nmrah Trading",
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
      <body className="min-h-full flex flex-col bg-background text-foreground tracking-tight">
        {children}
      </body>
    </html>
  );
}
