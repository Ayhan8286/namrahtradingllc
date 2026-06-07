import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Landmark, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, TrendingUp } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/property-investment",
  "Property Investment Advisory",
  "REGA-licensed property investment advisory in Saudi Arabia. We help corporate and private investors build high-yield real estate portfolios in the Kingdom."
);

export default function PropertyInvestmentPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Property Investment","item":"investment-services/property-investment"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Landmark size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Capital Growth</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Property <br />
            <span className="text-gold-gradient">Investment</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            REGA-licensed strategic advisory for high-yield real estate portfolios in Saudi Arabia&apos;s most dynamic districts.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">High-Yield <span className="text-gold">Advisory</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              The Saudi real estate market is entering a golden age of appreciation. Namrah Trading provides the technical and legal oversight required to navigate this landscape safely and profitably.
            </p>
            <div className="space-y-4">
              {[
                "Commercial land bank identification.",
                "High-yield industrial facility acquisition.",
                "Portfolio diversification across KSA provinces.",
                "Joint venture real estate developments.",
                "Yield optimization and property management."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-surface p-10 rounded-[40px] border border-white/10 relative overflow-hidden">
            <TrendingUp className="text-gold mb-6" size={40} />
            <h3 className="font-display font-bold text-2xl mb-4">Market Outlook</h3>
            <p className="text-foreground/50 text-sm mb-12">Riyadh&apos;s commercial sector is seeing unprecedented demand as regional HQs continue to mobilize. We identify the &quot;path of progress&quot; for early-stage capital.</p>
            <div className="space-y-6">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50 text-sm font-display uppercase tracking-widest">Target Districts</span>
                <span className="text-gold font-bold text-sm">Riyadh, Jeddah, NEOM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50 text-sm font-display uppercase tracking-widest">Asset Focus</span>
                <span className="text-gold font-bold text-sm">Industrial / Mixed-Use</span>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-full h-full bg-gold/5 blur-3xl -z-10" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-40 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <ShieldCheck size={40} className="text-gold mx-auto mb-8" />
          <h2 className="font-display font-black text-2xl md:text-4xl mb-8">Regulated. Licensed. Professional.</h2>
          <p className="text-foreground/60 text-lg leading-relaxed mb-12">All property investment advisory is conducted under our REGA license, ensuring full compliance with Saudi real estate laws and investor protection protocols.</p>
          <a href="/contact" className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all">Start Portfolio Discussion</a>
        </div>
      </section>
    </main>
  );
}
