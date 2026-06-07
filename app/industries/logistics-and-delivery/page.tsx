import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Truck, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Bike } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/logistics-and-delivery",
  "Logistics & Delivery Solutions",
  "Specialized fleet solutions for Saudi Arabia's logistics sector. From Keeta delivery bikes for last-mile to heavy trailers for long-haul distribution."
);

export default function LogisticsIndustryPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Logistics & Delivery","item":"industries/logistics-and-delivery"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Truck size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Industries Served</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Connecting <br />
            <span className="text-gold-gradient">The Kingdom</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            From last-mile urban delivery to regional heavy haulage, we provide the fleet power that fuels Saudi Arabia&apos;s logistics revolution.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
            <Image 
              src="/assets/localized/logistics-delivery-hero.jpg"
              alt="Logistics Hub" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Last-Mile <br /><span className="text-gold">To Long-Haul</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Saudi Arabia is rapidly becoming a global logistics hub. Namrah Trading supports this growth by supplying the specialized assets required for both urban couriers and industrial transport operators.
            </p>
            <div className="space-y-4">
              {[
                "Exclusive Keeta urban delivery bike fleets.",
                "High-volume courier van and pickup sourcing.",
                "Heavy-duty tractor units for inter-city logistics.",
                "Integrated fleet management and maintenance.",
                "Compliant registration for Ministry of Transport bodies."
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

      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <Bike className="text-gold mx-auto mb-8" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Optimize Your <br /><span className="text-gold">Logistics Chain</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discuss your fleet volume requirements with our logistics specialist team today.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Fleet Proposal <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
