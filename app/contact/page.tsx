import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import Script from "next/script";
import { MapPin, Phone, Mail, Clock, MessageSquare, ShieldCheck } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Namrah Trading LLC | Riyadh HQ | Fleet & Investment Strategy",
  description: "Contact our Riyadh headquarters for corporate fleet leasing, MISA investment advisory, and vehicle trading services. Licensed Saudi LLC, SAR 30M capital. Professional consultations available.",
  alternates: {
    canonical: "https://namrahtradingllc.com/contact/",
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
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Contact",
      "item": "https://namrahtradingllc.com/contact"
    }
  ]
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://namrahtradingllc.com/#localbusiness",
  "name": "Namrah Trading LLC",
  "image": "https://namrahtradingllc.com/assets/og-image.jpg",
  "telephone": "+966503022438",
  "email": "shahzad@namrahtrading.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2829 Al Madinah Al Munawarah Road, Al Faisaliyah District",
    "addressLocality": "Riyadh",
    "postalCode": "12891",
    "addressCountry": "SA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "24.7136",
    "longitude": "46.6753"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    "opens": "08:00",
    "closes": "18:00"
  },
  "priceRange": "$$$"
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="localbusiness-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Get in Touch</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Connect with Our <br />
            <span className="text-gold-gradient">Riyadh Headquarters</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Our specialized team is available for corporate consultations, fleet procurement strategy, and investment advisory services.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="px-6 pb-20 md:pb-40">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Address Card */}
            <div className="glass-surface p-10 rounded-[32px] border border-white/5 relative overflow-hidden group">
              <MapPin className="text-gold mb-8" size={32} />
              <h3 className="font-display font-bold text-xl mb-4">Physical Address</h3>
              <p className="text-foreground/60 text-sm leading-relaxed mb-8">
                2829 Al Madinah Al Munawarah Road<br />
                Al Faisaliyah District, Riyadh 12891<br />
                Kingdom of Saudi Arabia
              </p>
              <div className="pt-6 border-t border-white/5">
                <p className="text-[10px] text-foreground/30 font-black uppercase tracking-widest mb-1">National Address Short Code</p>
                <p className="text-gold font-mono font-bold">REFA2829</p>
              </div>
            </div>

            {/* Direct Communication */}
            <div className="glass-surface p-10 rounded-[32px] border border-white/5 relative overflow-hidden group">
              <Phone className="text-gold mb-8" size={32} />
              <h3 className="font-display font-bold text-xl mb-4">Direct Lines</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] text-foreground/30 font-black uppercase tracking-widest mb-1">WhatsApp & Mobile</p>
                  <a href="https://wa.me/966503022438" className="text-white hover:text-gold transition-colors font-display font-bold text-lg">+966 50 302 2438</a>
                </div>
                <div>
                  <p className="text-[10px] text-foreground/30 font-black uppercase tracking-widest mb-1">Executive Email</p>
                  <a href="mailto:shahzad@namrahtrading.com" className="text-white hover:text-gold transition-colors font-display font-bold text-lg">shahzad@namrahtrading.com</a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="glass-surface p-10 rounded-[32px] border border-white/5 relative overflow-hidden group">
              <Clock className="text-gold mb-8" size={32} />
              <h3 className="font-display font-bold text-xl mb-4">Operational Hours</h3>
              <div className="space-y-4 text-sm text-foreground/60 leading-relaxed">
                <div className="flex justify-between">
                  <span>Sunday - Thursday</span>
                  <span className="text-white font-bold">8 AM - 6 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday</span>
                  <span className="text-gold font-bold">Closed</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white font-bold italic text-[10px] uppercase">By Appointment Only</span>
                </div>
                <div className="pt-4 text-[10px] italic border-t border-white/5">
                  Timezone: Riyadh, KSA (GMT+3)
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-6 mb-20 md:mb-40">
        <div className="max-w-7xl mx-auto h-[400px] md:h-[600px] rounded-[40px] overflow-hidden glass-surface border border-white/10 relative">
          {/* We use an image placeholder for the map to keep it premium and stylized */}
          <Image 
            src="/assets/localized/riyadh-map-visual.jpg" 
            alt="Riyadh HQ Location Visual for Namrah Trading" 
            fill
            sizes="100vw"
            className="object-cover grayscale opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8 glass-surface rounded-3xl border border-gold/30 shadow-2xl backdrop-blur-md">
              <MapPin className="text-gold mx-auto mb-4" size={40} />
              <h4 className="font-display font-bold text-xl mb-2">Al Faisaliyah Headquarters</h4>
              <p className="text-xs text-foreground/50 mb-6">2829 Al Madinah Al Munawarah Road, Riyadh</p>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=24.6469,46.7215" // Placeholder coordinates for Al Faisaliyah Riyadh
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gold text-background px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gold-light transition-all"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <div className="mb-20">
        <ContactSection />
      </div>

      {/* Trust Signal */}
      <section className="px-6 pb-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center gap-4 mb-6">
            <ShieldCheck size={24} className="text-gold" />
            <span className="font-display font-bold text-sm uppercase tracking-widest">Compliant Saudi LLC</span>
          </div>
          <p className="text-foreground/40 text-xs leading-relaxed uppercase tracking-widest font-medium">
            Namrah Trading LLC is a registered Saudi Arabian company. We strictly adhere to the Anti-Concealment Law. No proxy or nominee services are offered. All fleet and investment services are provided through our own licensed entities.
          </p>
        </div>
      </section>
    </main>
  );
}
