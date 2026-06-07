import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Building, Truck, Zap, Landmark, PartyPopper, Globe } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries",
  "Industries Served",
  "Specialized fleet and industrial solutions for construction, logistics, oil & gas, government, and hospitality sectors across Saudi Arabia and the GCC."
);

const INDUSTRIES = [
  { name: "Construction", icon: Building, path: "/industries/construction", desc: "Supplying excavators, cranes, and heavy-duty site transport for giga-projects." },
  { name: "Logistics & Delivery", icon: Truck, path: "/industries/logistics-and-delivery", desc: "Last-mile Keeta bike fleets and long-haul trailer logistics solutions." },
  { name: "Oil, Gas & Industrial", icon: Zap, path: "/industries/oil-gas-and-industrial", desc: "Specialized machinery and rugged pickups for extreme energy-sector environments." },
  { name: "Government", icon: Landmark, path: "/industries/government", desc: "Compliant fleet leasing and procurement for municipal and statutory bodies." },
  { name: "Events & Hospitality", icon: PartyPopper, path: "/industries/events-and-hospitality", desc: "VIP shuttle fleets and specialized event logistics support in Riyadh and beyond." },
  { name: "Foreign Businesses", icon: Globe, path: "/industries/foreign-businesses", desc: "Market entry advisory and localized fleet management for international enterprises." },
];

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"}]} />
      {/* Hero */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center bg-white/5 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Market Coverage</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Sectors We <br />
            <span className="text-gold-gradient">Empower</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Namrah Trading provides specialized asset and advisory support across the most critical growth sectors of the Saudi economy.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 md:py-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind) => (
            <a key={ind.name} href={ind.path} className="group relative h-96 rounded-[32px] overflow-hidden border border-white/10 hover:border-gold/30 transition-all">
              {/* Overlay Content */}
              <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end bg-gradient-to-t from-background via-background/40 to-transparent">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-background transition-all">
                  <ind.icon size={24} />
                </div>
                <h3 className="font-display font-bold text-2xl mb-3 text-white group-hover:text-gold transition-colors">{ind.name}</h3>
                <p className="text-foreground/50 text-sm leading-relaxed mb-6 line-clamp-2">{ind.desc}</p>
                <span className="text-[10px] font-black uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">Industry Solutions &rarr;</span>
              </div>
              
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity -z-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Cross-Sector Integration */}
      <section className="py-20 md:py-40 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
                Integrated <br />
                <span className="text-gold-gradient">Market Depth</span>
              </h2>
              <p className="text-foreground/60 text-lg leading-relaxed mb-8">
                Our value lies in our ability to cross-pollinate expertise. Whether you are a foreign construction firm or a local logistics operator, we combine investment advisory with asset leasing to provide a single, compliant point of entry.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center text-gold text-xs font-bold">✓</div>
                  <p className="text-sm text-foreground/70">Unified fleet management across all sectors.</p>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center text-gold text-xs font-bold">✓</div>
                  <p className="text-sm text-foreground/70">Sector-specific regulatory compliance advisory.</p>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center text-gold text-xs font-bold">✓</div>
                  <p className="text-sm text-foreground/70">Scalable asset deployment for giga-projects.</p>
                </div>
              </div>
            </div>
            <div className="glass-surface p-12 rounded-[40px] border border-white/10 text-center">
              <Globe className="text-gold mx-auto mb-8" size={48} />
              <h3 className="font-display font-bold text-2xl mb-4">Saudi Arabia & Beyond</h3>
              <p className="text-foreground/50 text-sm leading-relaxed mb-10">
                Headquartered in Riyadh, our operational reach extends across all 13 provinces of the Kingdom, supporting the industrial heartbeat of the GCC.
              </p>
              <a 
                href="/contact"
                className="inline-block bg-white text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold hover:text-background transition-all"
              >
                Discuss Your Industry Need
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
