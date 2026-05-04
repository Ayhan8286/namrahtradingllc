import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import Script from "next/script";
import { ShieldCheck, Calendar, Wrench, FileText, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Corporate Fleet Leasing in Saudi Arabia | Namrah Trading",
  description: "Long-term fleet leasing in Saudi Arabia from Namrah Trading. Cars, SUVs, pickups, trucks, and machinery with full registration, insurance, and maintenance included. Request a custom fleet quote.",
  alternates: {
    canonical: "https://namrahtradingllc.com/fleet-and-equipment/leasing/",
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
      "name": "Fleet & Equipment",
      "item": "https://namrahtradingllc.com/fleet-and-equipment"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Corporate Fleet Leasing",
      "item": "https://namrahtradingllc.com/fleet-and-equipment/leasing"
    }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Corporate Fleet Leasing",
  "provider": {
    "@type": "Organization",
    "name": "Namrah Trading LLC"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Saudi Arabia"
  },
  "description": "Long-term fleet leasing in Saudi Arabia from Namrah Trading. Cars, SUVs, pickups, trucks, and machinery with full registration, insurance, and maintenance included."
};

const FEATURES = [
  { title: "Compliant Framework", desc: "100% legal Saudi leasing contracts that satisfy all Anti-Concealment and Ministry of Transport regulations.", icon: ShieldCheck },
  { title: "Full Maintenance", desc: "Our sister company, Gulf Namrah, handles all scheduled servicing, tires, and repairs to ensure maximum uptime.", icon: Wrench },
  { title: "Registration & Insurance", desc: "We manage all Istimara renewals and provide comprehensive corporate insurance coverage for every unit.", icon: FileText },
  { title: "Flexible Terms", desc: "Custom lease durations ranging from 12 to 60 months, tailored to your corporate project cycles.", icon: Calendar },
];

export default function LeasingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <NextImage 
            src="/assets/localized/corporate-fleet-leasing-ksa.jpg" 
            alt="Corporate Fleet Leasing KSA" 
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Fleet</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Corporate <br />
            <span className="text-gold-gradient">Fleet Leasing</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Scalable, high-availability asset solutions for enterprises operating in the Kingdom. We own the assets; you drive the growth.
          </p>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((f) => (
            <div key={f.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <f.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{f.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 md:py-40 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
              Operational <br />
              <span className="text-gold-gradient">Excellence</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              At Namrah Trading, we understand that a fleet is the lifeblood of industrial operations. Our leasing model is designed to remove the financial and administrative friction of asset ownership.
            </p>
            <div className="space-y-6">
              {[
                "SAR 30M capital backed asset ownership.",
                "Direct Ministry of Transport compliant logistics.",
                "Riyadh-based rapid response maintenance.",
                "Customized billing and reporting for large fleets."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl">
            <NextImage 
              src="/assets/localized/fleet-inventory-namrah.jpg" 
              alt="Fleet Inventory Namrah" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-white font-display font-black text-4xl">700+</p>
              <p className="text-gold text-xs font-bold uppercase tracking-widest">Active Units in KSA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-40 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-black text-3xl mb-12 text-center">Lease Activation <span className="text-gold">Process</span></h2>
          <div className="space-y-4">
            {[
              { step: "01", title: "Requirement Analysis", desc: "We define the vehicle specs, quantities, and operational terrain (Urban vs. Site)." },
              { step: "02", title: "Commercial Proposal", desc: "Tailored monthly rates based on lease duration and mileage expectations." },
              { step: "03", title: "Compliance Verification", desc: "Ensuring all corporate documents (CR, ZATCA) are aligned for the master lease." },
              { step: "04", title: "Fleet Deployment", desc: "Rapid delivery from our Riyadh hub to your specified operational zones." }
            ].map((s) => (
              <div key={s.step} className="flex flex-col md:flex-row gap-6 p-8 rounded-2xl glass-surface border border-white/5 hover:border-gold/20 transition-all">
                <span className="text-3xl font-display font-black text-gold/20">{s.step}</span>
                <div>
                  <h4 className="font-bold text-lg mb-2">{s.title}</h4>
                  <p className="text-foreground/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Ready to Optimize <br /><span className="text-gold">Your Fleet?</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact our executive leasing team in Riyadh for a comprehensive fleet analysis and commercial proposal.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Fleet Proposal <ArrowRight size={18} />
          </a>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/5 blur-[100px] -z-10" />
        </div>
      </section>
    </main>
  );
}
