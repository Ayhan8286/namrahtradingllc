import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Bike, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/delivery-bikes",
  "Delivery Bikes (Keeta)",
  "Official Keeta urban delivery bikes for last-mile logistics in the GCC. Specialized fleet leasing and rental for delivery operators in UAE and Saudi Arabia."
);

export default function DeliveryBikesPage() {
  const bikes = inventoryData.filter(item => item.category === "Bikes");

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Delivery Bikes","item":"fleet-and-equipment/delivery-bikes"}]} />
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Bike size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Keeta Delivery <br />
            <span className="text-gold-gradient">Bikes</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            The exclusive brand for urban last-mile logistics. We are the premier GCC partner for Keeta, providing fleet-ready delivery bikes for major logistics platforms.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Exclusive Brand</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Official GCC sourcing for Keeta bikes — purpose-built for delivery duty.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Last-Mile Ready</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Configured with delivery boxes and industrial specs for heavy daily use.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Bike className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Rental Packages</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Scalable weekly and monthly rental options for courier aggregators.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Urban <span className="text-gold">Logistics</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((item) => (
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
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing Keeta delivery bikes.`)}`}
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
