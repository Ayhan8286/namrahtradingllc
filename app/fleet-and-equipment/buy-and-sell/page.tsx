import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { Zap, Globe, ShieldCheck, Truck, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Buy & Sell Used Vehicles Saudi Arabia | Namrah Trading",
  description: "Get professional services to buy and sell used vehicles in Saudi Arabia. Sell company fleet in KSA or buy certified used commercial vehicles in Riyadh.",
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How does Namrah Trading evaluate the value of used company fleets in KSA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our specialist trading desk uses real-time market data across Saudi Arabia and the GCC, vehicle age, mileage, wear, and mechanical condition to provide a fair market valuation that aligns with commercial standards."
      }
    },
    {
      "@type": "Question",
      "name": "What documents are required to sell company fleet KSA assets legally?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Corporate sellers must provide a valid Commercial Registration (CR), updated Istimara (registration documents) for each vehicle, proof of VAT registration, and official corporate authorization for title transfers."
      }
    },
    {
      "@type": "Question",
      "name": "Are the used commercial vehicles you sell compliant with Saudi SASO guidelines?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every used commercial vehicle and piece of heavy machinery we procure or sell undergoes a multi-point inspection to ensure compliance with Saudi SASO guidelines and Ministry of Transport (MOT) regulations."
      }
    },
    {
      "@type": "Question",
      "name": "Where is the trading department located for physical inspections?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our commercial vehicle and asset trading department is headquartered at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891. Physical inspections can be scheduled directly at our central Riyadh depot."
      }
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <NextImage 
            src="/assets/localized/logistics-background.jpg" 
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
            <span className="text-gold-gradient">Used Vehicles Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Disposing of or expanding your business fleet requires a structured, secure approach. Namrah Trading LLC offers complete **buy and sell used vehicles Saudi Arabia** services to help corporations manage asset lifecycles seamlessly. Whether you want to **sell company fleet KSA** configurations at maximum value or procure certified **used commercial vehicles Riyadh** options for immediate operations, our experienced trading desk manages the transaction end-to-end. As a licensed Saudi LLC backed by SAR 30,000,000 in capital, we provide transparent valuations, compliant title transfers, and direct market access.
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

      {/* Corporate Copy & H2 Sections */}
      <section className="py-20 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-4xl mx-auto space-y-16">
          
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Strategic Corporate Lifecycle: Sell Company Fleet KSA
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Every corporate fleet reaches a point where maintenance costs outweigh operational returns. To **sell company fleet KSA** assets efficiently, businesses need a trusted partner who can offer realistic market evaluations and rapid liquidity.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              Namrah Trading provides a seamless disposal channel, purchasing entire logistics fleets, passenger cars, or heavy construction vehicles directly. This direct-purchase model keeps your balance sheet clean, eliminating the long holding costs associated with public auction sites and traditional brokerage services.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Procurement of Certified Used Commercial Vehicles Riyadh
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Expanding operations under tight timelines often makes new vehicle lead times impractical. Our inventory of certified **used commercial vehicles Riyadh** offers immediate solutions. Each unit undergoes a rigorous multi-point inspection check covering engine performance, chassis integrity, and compliance with Saudi SASO guidelines.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              From high-capacity cargo vans to heavy-duty tractor-trailers, our procured vehicles are fully ready to deploy. Every vehicle has clear title transfers, updated Istimara registrations, and complete maintenance history from our sister company, Gulf Namrah.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Maximize Recovery with Professional Fleet Remarketing Saudi Arabia
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Corporate asset managers look for recovery values that match their accounting targets. Through our dedicated **fleet remarketing Saudi Arabia** services, we coordinate professional valuations, vehicle detailing, and selective repairs to maximize the secondary market value of your assets.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              Based at our Riyadh office (2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891), our trading desk reaches potential buyers across Saudi Arabia and the broader GCC region, matching your surplus machinery or vehicles with active operational demand.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Integrated Mobility Services: Fleet Expansion & Capital Flexibility
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Asset disposal is only one part of a broader corporate fleet strategy. Many companies selling their used assets choose to transition to an asset-light model. At Namrah Trading, you can reinvest your liquidation proceeds directly into our tailored <Link href="/fleet-and-equipment/leasing/" className="text-gold hover:underline">corporate fleet leasing</Link> programs.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              Alternatively, if your business requires immediate transport for short-term project demands, we provide a large inventory of GCC-spec units through our flexible <Link href="/fleet-and-equipment/rental/" className="text-gold hover:underline">commercial vehicle rental</Link> division, ensuring your operations scale smoothly.
            </p>
          </div>

        </div>
      </section>

      {/* Asset Disposal Options Table */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-black text-3xl mb-8 text-center text-white">Disposal & Procurement Options</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 glass-surface">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="p-4 font-display font-bold text-white text-sm">Disposal Route</th>
                  <th className="p-4 font-display font-bold text-gold text-sm">Ideal For</th>
                  <th className="p-4 font-display font-bold text-white text-sm">Timeline / Terms</th>
                  <th className="p-4 font-display font-bold text-foreground/70 text-sm">Administrative Support</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm text-foreground/70">
                <tr>
                  <td className="p-4 font-bold text-white">Outright Purchase</td>
                  <td className="p-4">Fast capital recovery & cash conversion</td>
                  <td className="p-4">Paid within 7-14 Days</td>
                  <td className="p-4">Full Title Transfer & MOT clearance managed by Namrah Trading</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Fleet Trade-in</td>
                  <td className="p-4">Direct fleet modernization/exchange</td>
                  <td className="p-4">Offset lease/rental values</td>
                  <td className="p-4">Complete compliance transition managed directly by our team</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Remarketing Consignment</td>
                  <td className="p-4">Achieving maximum secondary market value</td>
                  <td className="p-4">Commission-based post-sale</td>
                  <td className="p-4">Full marketing, detailing & SASO inspections included</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Procurement Excellence */}
      <section className="py-20 md:py-32 px-6 bg-white/5">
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
              src="/assets/localized/truck-logistics.jpg" 
              alt="Truck Logistics" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Asset Categories */}
      <section className="py-20 md:py-32 px-6">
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

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-black text-3xl mb-12 text-center text-white">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div>
              <h4 className="text-white font-bold text-lg mb-2">How does Namrah Trading evaluate the value of used company fleets in KSA?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Our specialist trading desk uses real-time market data across Saudi Arabia and the GCC, vehicle age, mileage, wear, and mechanical condition to provide a fair market valuation that aligns with commercial standards.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">What documents are required to sell company fleet KSA assets legally?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Corporate sellers must provide a valid Commercial Registration (CR), updated Istimara (registration documents) for each vehicle, proof of VAT registration, and official corporate authorization for title transfers.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">Are the used commercial vehicles you sell compliant with Saudi SASO guidelines?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Yes. Every used commercial vehicle and piece of heavy machinery we procure or sell undergoes a multi-point inspection to ensure compliance with Saudi SASO guidelines and Ministry of Transport (MOT) regulations.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">Where is the trading department located for physical inspections?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Our commercial vehicle and asset trading department is headquartered at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891. Physical inspections can be scheduled directly at our central Riyadh depot.
              </p>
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
