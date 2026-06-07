import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Globe, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Building2 } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/foreign-businesses",
  "Foreign Business Solutions",
  "Specialized market entry and localized fleet management for international firms expanding into Saudi Arabia. Compliant, MISA-authorized advisory."
);

export default function ForeignBusinessIndustryPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Foreign Businesses","item":"industries/foreign-businesses"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Globe size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Industries Served</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Foreign <br />
            <span className="text-gold-gradient">Businesses</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            The bridge for global enterprises entering the Saudi market. We provide the legal safety and physical assets you need to mobilize in the Kingdom.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl">
            <Image 
              src="/assets/localized/foreign-businesses-hero.jpg"
              alt="International Meeting" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Operational <br /><span className="text-gold">Mobilization</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              International firms often struggle with the complexity of Saudi Arabian asset ownership and licensing. Namrah Trading acts as your local operational partner, providing compliant fleet leasing and market-entry advisory that allows you to focus on your global expertise.
            </p>
            <div className="space-y-4">
              {[
                "MISA-authorized market entry advisory.",
                "Localized fleet management and logistics.",
                "REGA-licensed commercial real estate sourcing.",
                "Compliance with Saudi Anti-Concealment Laws.",
                "Master Service Agreements (MSAs) for global entities."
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

      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <Building2 className="text-gold mx-auto mb-8" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Start Your <br /><span className="text-gold">Saudi Chapter</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Partner with a Riyadh-based leader who understands the needs of global corporate standards.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Market Entry Brief <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
