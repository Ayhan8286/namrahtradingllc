import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Landmark, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Gavel } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/government",
  "Government & Statutory Solutions",
  "Compliant fleet leasing and asset procurement for Saudi Arabian government bodies and statutory organizations. Fully aligned with local procurement regulations."
);

export default function GovernmentIndustryPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Government","item":"industries/government"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Landmark size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Industries Served</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Government <br />
            <span className="text-gold-gradient">& Statutory</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            A trusted Saudi partner for public sector asset requirements. Compliant, transparent, and aligned with the Kingdom&apos;s procurement standards.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
            <Image 
              src="/assets/localized/government-fleet-hero.jpg"
              alt="Official Architecture" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Public Sector <br /><span className="text-gold">Compliance</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              We understand the rigorous demands of government procurement in Saudi Arabia. Namrah Trading provides a fully licensed, SAR 30M capital-backed entity for high-volume asset contracts.
            </p>
            <div className="space-y-4">
              {[
                "Compliant with local content and procurement laws.",
                "High-volume passenger and utility fleet leasing.",
                "Authorized vendor for multiple statutory bodies.",
                "Rigorous reporting and SLA management.",
                "Dedicated government liaison and account support."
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
          <Gavel className="text-gold mx-auto mb-8" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Empower <br /><span className="text-gold">Public Service</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact our government relations team to discuss specialized fleet requirements and statutory procurement tenders.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Official Brief <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
