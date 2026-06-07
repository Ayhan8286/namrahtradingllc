import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Truck, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/heavy-trailers",
  "Heavy Trailers & Trucks",
  "Long-haul transport and heavy trailer procurement in Saudi Arabia. Supplying Mercedes Actros, Volvo FH, and Scania trucks for GCC-wide logistics."
);

export default function HeavyTrailersPage() {
  const trailers = inventoryData.filter(item => item.category === "Trailers");

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Heavy Trailers","item":"fleet-and-equipment/heavy-trailers"}]} />
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Truck size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Heavy Trailers <br />
            <span className="text-gold-gradient">& Trucks</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            The powerhouses of GCC logistics. We source and lease heavy-duty tractor units for cross-border and long-haul transportation.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Long-Haul Endurance</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">High-specification engines built for continuous operation across the GCC highways.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Modular Configs</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Available as standalone tractor units or complete tractor-trailer combinations.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Truck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Fleet Tracking</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Integrated GPS and telematics options for complete fleet visibility.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Logistics <span className="text-gold">Tractors</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trailers.map((item) => (
              <div key={item.id} className="glass-surface rounded-3xl overflow-hidden border border-white/5 group">
                <div className="h-64 relative overflow-hidden">
                  <NextImage 
                    src={item.image} 
                    alt={item.name} 
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gold text-background text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg">
                      {item.badge}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-display font-bold text-2xl mb-4 text-white">{item.name}</h3>
                  <p className="text-foreground/50 text-sm leading-relaxed mb-8">{item.description}</p>
                  <a 
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing a ${item.name} heavy truck.`)}`}
                    target="_blank"
                    className="w-full bg-white/5 border border-white/10 text-white py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gold hover:text-background hover:border-gold transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={16} /> Inquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
