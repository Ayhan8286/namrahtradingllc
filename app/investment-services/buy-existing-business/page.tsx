import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Briefcase, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, TrendingUp } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/buy-existing-business",
  "Buy an Existing Business",
  "Acquisition and M&A advisory for foreign and local investors looking to buy operational businesses in Saudi Arabia. Professional brokerage and due diligence."
);

export default function BuyBusinessPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Buy Existing Business","item":"investment-services/buy-existing-business"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Briefcase size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">M&A Advisory</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Buy an <br />
            <span className="text-gold-gradient">Existing Business</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Acquire operational excellence. We identify and facilitate the acquisition of established Saudi enterprises for international investors.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Strategic <span className="text-gold">Acquisitions</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Entering the Saudi market through acquisition is often the fastest route to scale. Namrah Trading identifies businesses with strong local fundamentals, verified licenses, and active client bases.
            </p>
            <div className="space-y-4">
              {[
                "Target identification and discrete outreach.",
                "Financial and legal due diligence facilitation.",
                "Valuation and price negotiation advisory.",
                "Title and license transfer management.",
                "MISA and Ministry of Commerce alignment."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-surface p-10 rounded-[40px] border border-white/10">
            <TrendingUp className="text-gold mb-6" size={40} />
            <h3 className="font-display font-bold text-2xl mb-4">Active Mandates</h3>
            <p className="text-foreground/50 text-sm mb-8">We currently hold mandates for buyers looking for enterprises in the following sectors:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["Logistics & Transport", "Construction & Site Services", "Industrial Manufacturing", "Hospitality & Retail"].map(s => (
                <div key={s} className="bg-white/5 p-4 rounded-xl text-xs font-bold uppercase tracking-widest border border-white/5">{s}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-3xl mb-8">Confidentiality is Paramount</h2>
          <p className="text-foreground/60 mb-12">All M&A discussions are handled with strict executive confidentiality. We protect both buyer and seller interests throughout the facilitation process.</p>
          <a href="/contact" className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all">Discuss Acquisition</a>
        </div>
      </section>
    </main>
  );
}
