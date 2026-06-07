import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { TrendingUp, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Users } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/sell-your-business",
  "Sell Your Business",
  "Divestment and exit advisory for Saudi-based business owners. We connect sellers with qualified local and international investors through a discrete, professional process."
);

export default function SellBusinessPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Sell Your Business","item":"investment-services/sell-your-business"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <TrendingUp size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Exit Strategy</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Sell Your <br />
            <span className="text-gold-gradient">Saudi Enterprise</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Maximize your exit value. We facilitate the professional divestment of Saudi businesses to global and regional capital.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="glass-surface p-10 rounded-[40px] border border-white/10">
              <Users className="text-gold mb-6" size={40} />
              <h3 className="font-display font-bold text-2xl mb-4">Qualified Buyers</h3>
              <p className="text-foreground/50 text-sm mb-8">Namrah Trading maintains a network of international investors, family offices, and corporate aggregators actively seeking acquisitions in:</p>
              <div className="space-y-4">
                {[
                  "Fleet & Logistics Companies",
                  "Heavy Machinery Dealerships",
                  "Industrial Service Providers",
                  "Commercial Real Estate Portfolios"
                ].map(s => (
                  <div key={s} className="flex items-center gap-3 text-white font-bold text-sm">
                    <div className="w-2 h-2 bg-gold rounded-full" /> {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Professional <br /><span className="text-gold">Divestment</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Selling a business in Saudi Arabia requires more than just a buyer; it requires a deep understanding of MISA, ZATCA, and Ministry of Commerce transfer regulations. We handle the complexity so you can focus on the value.
            </p>
            <div className="space-y-4">
              {[
                "Strategic valuation based on Saudi market multiples.",
                "Preparation of professional Information Memorandums.",
                "Discrete buyer matching and vetting.",
                "Supervision of the legal transfer process.",
                "Escrow and settlement facilitation."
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

      <section className="py-20 px-6 text-center bg-white/5 border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-3xl mb-8">Start Your Exit Journey</h2>
          <p className="text-foreground/60 mb-12">Every conversation is treated with 100% confidentiality. We ensure your business is presented in the most professional light to global capital.</p>
          <a href="/contact" className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all">Consult on Divestment</a>
        </div>
      </section>
    </main>
  );
}
