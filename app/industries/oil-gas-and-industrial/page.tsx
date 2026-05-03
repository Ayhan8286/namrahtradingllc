import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { Zap, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Construction } from "lucide-react";

export const metadata: Metadata = {
  title: "Oil, Gas & Industrial Solutions | Namrah Trading LLC",
  description: "Specialized machinery and rugged fleet solutions for the Saudi energy and industrial sectors. Supplying explosion-proof specs and heavy-duty 4x4s for remote zones.",
};

export default function OilGasIndustryPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Zap size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Industries Served</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Oil, Gas <br />
            <span className="text-gold-gradient">& Industrial</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Rugged asset solutions for the Kingdom&apos;s primary industrial heartbeat. Built for extreme conditions and high-security zones.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Extreme <br /><span className="text-gold">Duty Specs</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Operating in the Empty Quarter or at industrial giga-sites requires more than just standard vehicles. Namrah Trading provides heavy-duty 4x4s, explosion-proof industrial equipment, and machinery tailored to Saudi Aramco and industrial zone safety standards.
            </p>
            <div className="space-y-4">
              {[
                "Roll-over protection (ROPS) equipped 4x4s.",
                "Heavy machinery for oilfield site preparation.",
                "High-clearance pickups for remote exploration.",
                "Compliance with industrial zone security permits.",
                "Rapid mobile maintenance for remote operations."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1543083115-638c32cd3d58?q=80&w=2070&auto=format&fit=crop" 
              alt="Industrial Plant" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <Construction className="text-gold mx-auto mb-8" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Secure Your <br /><span className="text-gold">Industrial Assets</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact our industrial specialists to discuss specialized equipment sourcing and compliant fleet leasing for the energy sector.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Industrial Audit <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
