import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { TrendingUp, Building2, Globe, Users, Briefcase, Landmark } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services",
  "Investment Services",
  "MISA-licensed foreign investment advisory and REGA-licensed commercial real estate services in Saudi Arabia. We help foreign entities navigate the Kingdom's economy."
);

const SERVICES = [
  { name: "Foreign Investor Services", icon: Globe, path: "/investment-services/foreign-investor-services", desc: "MISA-authorized advisory for market entry and entity establishment." },
  { name: "Buy Existing Business", icon: Briefcase, path: "/investment-services/buy-existing-business", desc: "M&A advisory for acquiring operational businesses in the Saudi market." },
  { name: "Sell Your Business", icon: TrendingUp, path: "/investment-services/sell-your-business", desc: "Strategic exit planning and divestment services for Saudi-based enterprises." },
  { name: "Business Opportunities", icon: Users, path: "/investment-services/business-opportunities", desc: "Curated joint venture and investment opportunities across industrial sectors." },
  { name: "Commercial Real Estate", icon: Building2, path: "/investment-services/commercial-real-estate", desc: "REGA-licensed brokerage and management for commercial and industrial land." },
  { name: "Property Investment", icon: Landmark, path: "/investment-services/property-investment", desc: "Strategic real estate portfolio management for corporate and private investors." },
];

export default function InvestmentPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"}]} />
      {/* Hero */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center bg-white/5 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Capital & Advisory</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Investment <br />
            <span className="text-gold-gradient">Services</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Namrah Trading provides the legal and strategic bridge for international capital to access the Kingdom&apos;s rapidly expanding economy.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-8 leading-tight">MISA & REGA <span className="text-gold">Licensed</span></h2>
          <p className="text-foreground/60 text-lg leading-relaxed mb-12">
            Unlike standard trading firms, Namrah Trading holds specialized licenses from the Ministry of Investment (MISA) and the Real Estate General Authority (REGA), authorizing us to provide sophisticated B2B advisory and real estate services.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-6 py-3 rounded-full glass-surface border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest">MISA Authorized</span>
            <span className="px-6 py-3 rounded-full glass-surface border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest">REGA Registered</span>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-40 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((serv) => (
              <a key={serv.name} href={serv.path} className="glass-surface p-10 rounded-[32px] border border-white/5 hover:border-gold/20 transition-all group">
                <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-8 group-hover:bg-gold group-hover:text-background transition-all">
                  <serv.icon size={32} />
                </div>
                <h3 className="font-display font-bold text-2xl mb-4 text-white">{serv.name}</h3>
                <p className="text-foreground/50 text-sm leading-relaxed mb-8">{serv.desc}</p>
                <span className="text-[10px] font-black uppercase tracking-widest text-gold">Explore Service &rarr;</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Anti-Tasattur Commitment */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center glass-surface p-12 md:p-20 rounded-[40px] border border-white/10 relative overflow-hidden">
          <TrendingUp className="text-gold mx-auto mb-8" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Legal Market <br /><span className="text-gold">Entry</span></h2>
          <p className="text-foreground/60 leading-relaxed mb-12">
            We specialize in helping foreign businesses transition from &quot;tasattur&quot; arrangements to legitimate, 100% owned legal structures in Saudi Arabia. Our advisory ensures you own your future in the Kingdom.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Start Your Market Entry
          </a>
          <div className="absolute top-0 left-0 w-full h-full bg-gold/5 blur-3xl -z-10" />
        </div>
      </section>
    </main>
  );
}
