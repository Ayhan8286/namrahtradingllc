import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Building2, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, MapPin } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/commercial-real-estate",
  "Commercial Real Estate (REGA)",
  "REGA-licensed commercial real estate services in Saudi Arabia. We specialize in industrial land, warehouses, and office spaces for corporate clients in Riyadh."
);

const REGA_FEATURES = [
  { title: "REGA Licensed", desc: "Authorized by the Real Estate General Authority for brokerage and property management.", icon: ShieldCheck },
  { title: "Industrial Focus", desc: "Specializing in warehouses, logistics hubs, and industrial yards for fleet operators.", icon: MapPin },
  { title: "Corporate Leasing", desc: "Negotiating and managing long-term office and facility leases for international firms.", icon: Building2 },
  { title: "Portfolio Advisory", desc: "Strategic advice on commercial property acquisition for long-term capital growth.", icon: CheckCircle2 },
];

export default function CommercialREPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Commercial Real Estate","item":"investment-services/commercial-real-estate"}]} />
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Investment</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Commercial <br />
            <span className="text-gold-gradient">Real Estate</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            REGA-licensed facilitation for the Kingdom&apos;s most valuable commercial and industrial assets.
          </p>
        </div>
      </section>

      {/* REGA Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REGA_FEATURES.map((f) => (
            <div key={f.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <f.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{f.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industrial Advantage */}
      <section className="py-20 md:py-40 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl">
            <Image 
              src="/assets/localized/commercial-real-estate-hero.jpg"
              alt="Industrial Warehouse" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
              Industrial <br />
              <span className="text-gold-gradient">Land & Facilities</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Finding the right base for your operations in Riyadh requires local depth. Our real estate division focuses on the &quot;last-mile&quot; and &quot;heavy-industrial&quot; sectors, identifying land and facilities that align with Ministry of Transport and ZATCA logistics requirements.
            </p>
            <div className="space-y-4">
              {[
                "Authorized property valuation and brokerage.",
                "Warehouse sourcing for logistics aggregators.",
                "Corporate HQ identification in Riyadh's prime zones.",
                "Legal due diligence for property acquisitions.",
                "Facilities management advisory."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Secure Your <br /><span className="text-gold">Physical Footprint</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discuss your industrial or corporate real estate requirements with our REGA-licensed team today.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Request Property Brief <ArrowRight size={18} />
            </a>
            <a 
              href="https://wa.me/966503022438"
              className="inline-flex items-center justify-center gap-3 glass-surface border border-white/10 text-white px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              WhatsApp Real Estate Team
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
