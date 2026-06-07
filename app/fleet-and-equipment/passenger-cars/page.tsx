import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Car, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/passenger-cars",
  "Passenger Cars & Sedans",
  "B2B passenger car procurement and leasing in Saudi Arabia. GCC-spec sedans from Toyota, Mercedes, BMW, and more for corporate executive fleets."
);

export default function PassengerCarsPage() {
  const cars = inventoryData.filter(item => item.category === "Cars");

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Passenger Cars & Sedans","item":"fleet-and-equipment/passenger-cars"}]} />
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Car size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Passenger Cars <br />
            <span className="text-gold-gradient">& Sedans</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Premium executive sedans and high-volume fleet cars, all fully GCC-spec and ready for deployment across the Kingdom.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Full GCC Specs</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Every vehicle is verified for Middle Eastern climate and fuel standards.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Enterprise Ready</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Available for bulk corporate leasing or direct individual procurement.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Car className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Brand Diversity</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">From Toyota reliability to Mercedes-Benz executive luxury.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Available <span className="text-gold">Brands</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((item) => (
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
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing a ${item.name} sedan.`)}`}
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

      {/* Global Sourcing Message */}
      <section className="mt-20 md:mt-40 px-6">
        <div className="max-w-4xl mx-auto text-center glass-surface p-12 md:p-20 rounded-[40px] border border-white/10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-6 leading-tight">Need a Specific <br /><span className="text-gold">Fleet Configuration?</span></h2>
          <p className="text-foreground/50 leading-relaxed mb-10">
            If you require a specific brand or quantity not listed here, our global procurement team can source, import, and clear any vehicle on your behalf.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Custom Sourcing
          </a>
        </div>
      </section>
    </main>
  );
}
