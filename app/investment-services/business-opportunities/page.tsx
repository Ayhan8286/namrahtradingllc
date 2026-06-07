import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Users, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Lightbulb } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/business-opportunities",
  "Saudi Business Opportunities",
  "Curated joint venture and investment opportunities in the Saudi Arabian industrial and logistics sectors. Partner with verified local entities through Namrah Trading."
);

export default function BusinessOpportunitiesPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Business Opportunities","item":"investment-services/business-opportunities"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Lightbulb size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Market Growth</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Saudi Business <br />
            <span className="text-gold-gradient">Opportunities</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Direct access to high-growth joint ventures and industrial projects in the Kingdom of Saudi Arabia.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 leading-tight">Strategic <span className="text-gold">Joint Ventures</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed max-w-3xl mx-auto">
              Namrah Trading identifies and vets investment opportunities where international expertise meets local market demand. We act as the facilitator for verified partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-surface p-12 rounded-[40px] border border-white/10 hover:border-gold/30 transition-all">
              <Users className="text-gold mb-8" size={40} />
              <h3 className="font-display font-bold text-2xl mb-4">Industrial Partnerships</h3>
              <p className="text-foreground/50 text-sm leading-relaxed mb-8">Opportunities for global manufacturing and service firms to partner with established Saudi industrial operators under 100% legal frameworks.</p>
              <ul className="space-y-4">
                {["Giga-Project Supply Chain", "Specialized Logistics JVs", "Renewable Energy Support", "Infrastructure Maintenance"].map(item => (
                  <li key={item} className="flex gap-3 items-center text-white/80 font-medium text-sm">
                    <CheckCircle2 className="text-gold" size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-surface p-12 rounded-[40px] border border-white/10 hover:border-gold/30 transition-all">
              <ShieldCheck className="text-gold mb-8" size={40} />
              <h3 className="font-display font-bold text-2xl mb-4">Market Entry Mandates</h3>
              <p className="text-foreground/50 text-sm leading-relaxed mb-8">Localized investment opportunities for international capital seeking entry into Riyadh&apos;s commercial and logistics landscape.</p>
              <ul className="space-y-4">
                {["REGA-Licensed Property Funds", "Fleet Expansion Capital", "Tech-Logistics Integration", "Government Tender Consortia"].map(item => (
                  <li key={item} className="flex gap-3 items-center text-white/80 font-medium text-sm">
                    <CheckCircle2 className="text-gold" size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-40 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-black text-3xl md:text-5xl mb-8">Vetted. Local. <span className="text-gold">Compliant.</span></h2>
          <p className="text-foreground/60 text-lg leading-relaxed mb-12">
            Every opportunity in our portfolio has undergone rigorous local due diligence to ensure compliance with Ministry of Investment and Ministry of Commerce standards.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Opportunity Brief <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
