import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import Script from "next/script";
import { Zap, Globe, ShieldCheck, Truck, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Buy & Sell Industrial Assets | Saudi Arabia | Namrah Trading",
  description: "Global procurement and disposal of corporate fleets, trucks, and heavy machinery in Saudi Arabia. We buy and sell GCC-spec vehicles and industrial equipment. Direct agency service.",
  alternates: {
    canonical: "https://namrahtradingllc.com/fleet-and-equipment/buy-and-sell/",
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
      "name": "Buy & Sell Assets",
      "item": "https://namrahtradingllc.com/fleet-and-equipment/buy-and-sell"
    }
  ]
};

const TRADING_FEATURES = [
  { title: "Global Sourcing", desc: "Access to international auctions and manufacturers for direct procurement.", icon: Globe },
  { title: "Trade-In & Sell", desc: "Professional valuation and disposal of your existing corporate fleet assets.", icon: Zap },
  { title: "Customs Facilitation", desc: "End-to-end handling of import duties, SASO certification, and clearance.", icon: ShieldCheck },
  { title: "Logistics Delivery", desc: "Door-to-door delivery of purchased assets across the GCC region.", icon: Truck },
];

export default function BuySellPage() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <NextImage 
            src="https://images.pexels.com/photos/1010079/pexels-photo-1010079.jpeg?auto=compress&cs=tinysrgb&w=1600" 
            alt="Logistics Background" 
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/20 to-background" />
        </div>
        <div className="absolute inset-0 bg-gold/10 blur-[120px] z-0 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Fleet</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Buy & Sell <br />
            <span className="text-gold-gradient">Asset Trading</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Direct acquisition and corporate disposal of heavy machinery, industrial trucks, and passenger vehicles.
          </p>
        </div>
      </section>

      {/* Trading Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRADING_FEATURES.map((f) => (
            <div key={f.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <f.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{f.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Procurement Excellence */}
      <section className="py-20 md:py-40 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
              Direct <br />
              <span className="text-gold-gradient">Procurement</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Namrah Trading acts as a fully licensed Saudi agency for the procurement of high-value industrial assets. We handle the complexity of global sourcing while you deal with a local, Riyadh-based partner.
            </p>
            <div className="space-y-6">
              {[
                "Source-to-site procurement for giga-projects.",
                "Rigorous multi-point technical inspection for used assets.",
                "Title transfer and registration facilitation in KSA.",
                "Transparent commission and agency fee structures.",
                "Licensed for both retail and wholesale asset trading."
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
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop" 
              alt="Truck Logistics" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Asset Categories */}
      <section className="py-20 md:py-40 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-black text-3xl md:text-5xl mb-12 text-white">Assets We <span className="text-gold">Trade</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="text-gold font-bold mb-4 uppercase tracking-widest text-xs">Vehicles</h4>
              <ul className="text-foreground/50 text-sm space-y-3">
                <li>• Corporate Passenger Sedans (Toyota, Benz, BMW)</li>
                <li>• 4x4 Off-Road & Executive SUVs (Patrol, Land Cruiser)</li>
                <li>• Commercial Vans & Logistics Pickups</li>
                <li>• Urban Delivery Motorbikes (Keeta)</li>
              </ul>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="text-gold font-bold mb-4 uppercase tracking-widest text-xs">Heavy Equipment</h4>
              <ul className="text-foreground/50 text-sm space-y-3">
                <li>• Excavators, Dozers & Loaders (CAT, Komatsu)</li>
                <li>• Long-Haul Tractor-Trailer Trucks (Mercedes Actros)</li>
                <li>• Industrial Cranes & Material Handlers</li>
                <li>• Construction Power Generators & Ancillary Assets</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Liquidate or <br /><span className="text-gold">Acquire?</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you are upgrading your fleet or liquidating assets, our trading desk provides the market reach and legal safety you need.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href="/contact"
              className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Start Procurement <ArrowRight size={18} className="inline ml-2" />
            </a>
            <a 
              href="https://wa.me/966503022438"
              className="inline-block glass-surface border border-white/10 text-white px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              Sell Your Asset
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
