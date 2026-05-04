import React from "react";
import { Metadata } from "next";
import Script from "next/script";
import { Car, Truck, Construction, ShieldCheck, Clock, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial Fleet & Equipment Solutions | Saudi Arabia | Namrah Trading",
  description: "Comprehensive fleet leasing, rental, and trading for cars, SUVs, pickups, trucks, and heavy machinery in Saudi Arabia. 700+ units, fully maintained, Riyadh headquarters.",
  alternates: {
    canonical: "https://namrahtradingllc.com/fleet-and-equipment/",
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
    }
  ]
};

const CATEGORIES = [
  { name: "Passenger Cars", icon: Car, path: "/fleet-and-equipment/passenger-cars", desc: "GCC-spec sedans and hatchbacks for corporate and executive fleets." },
  { name: "SUVs & 4x4", icon: Zap, path: "/fleet-and-equipment/suvs-and-4x4", desc: "Premium and industrial SUVs including the Land Cruiser and Patrol legends." },
  { name: "Pickups & Trucks", icon: Truck, path: "/fleet-and-equipment/pickups-and-trucks", desc: "Light and mid-size pickup trucks for logistics and site operations." },
  { name: "Heavy Trailers", icon: Truck, path: "/fleet-and-equipment/heavy-trailers", desc: "Long-haul tractor-trailers for regional GCC distribution." },
  { name: "Heavy Machinery", icon: Construction, path: "/fleet-and-equipment/heavy-machinery", desc: "CAT, Komatsu, and JCB excavators, dozers, and loaders." },
  { name: "Delivery Bikes", icon: Car, path: "/fleet-and-equipment/delivery-bikes", desc: "Exclusive Keeta urban delivery bikes for last-mile logistics." },
];

export default function FleetPage() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center bg-white/5 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">The Asset Hub</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Fleet & Equipment <br />
            <span className="text-gold-gradient">Solutions</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            From urban delivery bikes to heavy-duty mining machinery, Namrah Trading provides the assets that move Saudi Arabia forward.
          </p>
        </div>
      </section>

      {/* Core Services Selection */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <a href="/fleet-and-equipment/leasing" className="glass-surface p-10 rounded-[32px] border border-white/10 hover:border-gold/30 transition-all group">
            <ShieldCheck className="text-gold mb-6" size={40} />
            <h3 className="font-display font-bold text-2xl mb-4 group-hover:text-gold transition-colors">Corporate Leasing</h3>
            <p className="text-foreground/50 text-sm leading-relaxed mb-8">Long-term, compliant lease agreements including maintenance and registration management.</p>
            <span className="text-xs font-black uppercase tracking-widest text-white group-hover:text-gold transition-colors">Explore Leasing &rarr;</span>
          </a>
          <a href="/fleet-and-equipment/rental" className="glass-surface p-10 rounded-[32px] border border-white/10 hover:border-gold/30 transition-all group">
            <Clock className="text-gold mb-6" size={40} />
            <h3 className="font-display font-bold text-2xl mb-4 group-hover:text-gold transition-colors">Short-Term Rental</h3>
            <p className="text-foreground/50 text-sm leading-relaxed mb-8">Flexible rental solutions for project-based requirements and peak-demand logistics.</p>
            <span className="text-xs font-black uppercase tracking-widest text-white group-hover:text-gold transition-colors">Explore Rental &rarr;</span>
          </a>
          <a href="/fleet-and-equipment/buy-and-sell" className="glass-surface p-10 rounded-[32px] border border-white/10 hover:border-gold/30 transition-all group">
            <Zap className="text-gold mb-6" size={40} />
            <h3 className="font-display font-bold text-2xl mb-4 group-hover:text-gold transition-colors">Buy & Sell Assets</h3>
            <p className="text-foreground/50 text-sm leading-relaxed mb-8">Direct procurement and disposal of vehicles and heavy machinery with GCC-wide delivery.</p>
            <span className="text-xs font-black uppercase tracking-widest text-white group-hover:text-gold transition-colors">Explore Trading &rarr;</span>
          </a>
        </div>
      </section>

      {/* Asset Categories Grid */}
      <section className="py-20 md:py-40 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-6 text-white">Asset <span className="text-gold">Categories</span></h2>
            <p className="text-foreground/40 max-w-2xl text-sm md:text-base leading-relaxed">
              We maintain a diverse, 700+ unit portfolio sourced from the world&apos;s leading manufacturers. Every asset is verified for GCC specifications.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <a key={cat.name} href={cat.path} className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all group flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-background transition-all">
                    <cat.icon size={24} />
                  </div>
                  <h4 className="font-display font-bold text-xl mb-3 text-white">{cat.name}</h4>
                  <p className="text-foreground/50 text-sm leading-relaxed mb-8">{cat.desc}</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">View Inventory &rarr;</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Message */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <ShieldCheck size={40} className="text-gold mx-auto mb-8" />
          <h2 className="font-display font-bold text-2xl md:text-3xl mb-8 leading-tight">Legally Owned. <span className="text-gold">Operationally Ready.</span></h2>
          <p className="text-foreground/60 leading-relaxed">
            Namrah Trading owns its assets directly. We provide the legal framework, insurance, and maintenance, allowing your business to focus on its core operations without the burden of asset management.
          </p>
        </div>
      </section>
    </main>
  );
}
