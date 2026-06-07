import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Clock, MapPin, ShieldCheck, Truck, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/rental",
  "Short-Term Fleet Rental",
  "Flexible, short-term vehicle and machinery rental for projects and logistics peak demand in Saudi Arabia. GCC-spec fleet ready for immediate deployment."
);

const RENTAL_TYPES = [
  { title: "Project Based", desc: "Rental durations matched to your specific contract timeline, from 1 to 11 months.", icon: Clock },
  { title: "GCC Sourcing", desc: "Immediate access to our 700+ unit inventory across the UAE and Saudi Arabia.", icon: Truck },
  { title: "Site Delivery", desc: "End-to-end logistics including delivery of vehicles and machinery directly to your site.", icon: MapPin },
  { title: "Fully Compliant", desc: "All rental agreements are 100% compliant with KSA Ministry of Transport standards.", icon: ShieldCheck },
];

export default function RentalPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Rental","item":"fleet-and-equipment/rental"}]} />
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden min-h-[500px] flex items-center justify-center">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <NextImage 
            src="/assets/localized/construction-pickup-fleet.jpg"
            alt="Fleet Background" 
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/20 to-background" />
        </div>

        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-gold/10 blur-[120px] z-0 rounded-full translate-y-[-50%]" />

        {/* Content Layer */}
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Fleet</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Short-Term <br />
            <span className="text-gold-gradient">Fleet Rental</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Agile asset solutions for temporary projects, peak-season logistics, and immediate industrial mobilization.
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {RENTAL_TYPES.map((r) => (
            <div key={r.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <r.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{r.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 md:py-40 px-6 bg-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative h-[600px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
              <NextImage 
                src="/assets/localized/vehicle-registration-guide.jpg"
                alt="Construction Site Fleet" 
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            <div>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
                Responsive <br />
                <span className="text-gold-gradient">Asset Access</span>
              </h2>
              <p className="text-foreground/60 text-lg leading-relaxed mb-8">
                For many giga-projects in the Kingdom, long-term leasing isn&apos;t always the answer. Our rental division provides the flexibility to scale your fleet up or down as project milestones are met.
              </p>
              <div className="space-y-4">
                {[
                  "No long-term capital commitment required.",
                  "Rapid deployment within 48-72 hours across KSA.",
                  "Replacement vehicle guarantee included.",
                  "Simplified monthly billing per project site.",
                  "Full GCC-spec machinery and vehicle inventory."
                ].map((text) => (
                  <div key={text} className="flex gap-4 items-center">
                    <CheckCircle2 className="text-gold shrink-0" size={20} />
                    <span className="text-foreground/70 font-medium">{text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12 p-8 glass-surface rounded-3xl border border-gold/20">
                <p className="text-gold font-bold text-sm mb-2 uppercase tracking-widest">Fleet Monitoring</p>
                <p className="text-foreground/50 text-xs leading-relaxed italic">
                  Every rental unit can be equipped with GPS tracking and telematics through Gulf Namrah Transport, providing real-time visibility into your project operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories for Rental */}
      <section className="py-20 md:py-40 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-black text-3xl md:text-5xl mb-12 text-white">Rental <span className="text-gold">Inventory</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["SUVs", "Pickups", "Trucks", "Machinery", "Sedans", "Trailers", "Keeta Bikes", "Buses"].map((item) => (
              <div key={item} className="glass-surface p-6 rounded-2xl border border-white/5 hover:border-gold/30 transition-all font-display font-bold text-foreground/70 hover:text-gold uppercase tracking-tighter text-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Need Assets <br /><span className="text-gold">Immediately?</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Our Riyadh logistics hub is standing by to mobilize your fleet. Discuss your project timeline with us today.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Get Rental Quote <ArrowRight size={18} />
            </a>
            <a 
              href="https://wa.me/966503022438"
              className="inline-flex items-center justify-center gap-3 glass-surface border border-white/10 text-white px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              WhatsApp Dispatch
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
