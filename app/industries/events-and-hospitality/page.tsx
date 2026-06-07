import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { PartyPopper, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, UserCheck } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/events-and-hospitality",
  "Events & Hospitality Solutions",
  "Premium VIP shuttle fleets and specialized logistics for the Saudi events and hospitality sector. From Riyadh Season support to hotel executive transport."
);

export default function EventsIndustryPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Events & Hospitality","item":"industries/events-and-hospitality"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <PartyPopper size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Industries Served</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Events & <br />
            <span className="text-gold-gradient">Hospitality</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Premium fleet solutions for the Kingdom&apos;s most prestigious events and hospitality operators.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">VIP & <br /><span className="text-gold">Executive Presence</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              From Riyadh Season to high-profile international summits, we provide the luxury shuttle fleets and executive sedans that reflect the Kingdom&apos;s hospitality standards. Our fleet is pristine, modern, and operationally ready.
            </p>
            <div className="space-y-4">
              {[
                "Luxury executive sedan fleets (Mercedes-Benz, BMW).",
                "High-capacity VIP shuttle buses and vans.",
                "Short-term rental for seasonal events.",
                "24/7 technical and logistics support.",
                "Prisinte, high-specification vehicle conditions."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
            <Image 
              src="/assets/localized/events-hospitality-hero.jpg"
              alt="Luxury Event" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <UserCheck className="text-gold mx-auto mb-8" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Elevate Your <br /><span className="text-gold">Guest Experience</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discuss your seasonal event or long-term hospitality fleet requirements with our Riyadh-based team.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request VIP Fleet Quote <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
