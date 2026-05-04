import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import Script from "next/script";
import { Globe, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Landmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Foreign Investor Services in Saudi Arabia | MISA Advisory",
  description: "MISA-licensed foreign investment advisory for businesses entering Saudi Arabia. Full setup support, licensed entity establishment, and ongoing operational services. Confidential consultation available.",
  alternates: {
    canonical: "https://namrahtradingllc.com/investment-services/foreign-investor-services/",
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
      "name": "Investment Services",
      "item": "https://namrahtradingllc.com/investment-services"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Foreign Investor Services",
      "item": "https://namrahtradingllc.com/investment-services/foreign-investor-services"
    }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Foreign Investor Services (MISA)",
  "provider": {
    "@type": "Organization",
    "name": "Namrah Trading LLC"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Saudi Arabia"
  },
  "description": "MISA-licensed foreign investment advisory for businesses entering Saudi Arabia. Full setup support, licensed entity establishment, and ongoing operational services."
};

const MISA_STEPS = [
  { title: "MISA License Acquisition", desc: "We guide you through the Ministry of Investment portal to secure your operational license.", icon: Landmark },
  { title: "Entity Structuring", desc: "Professional advice on LLC, Branch, or Joint Venture setups tailored to your sector.", icon: ShieldCheck },
  { title: "National Address & CR", desc: "Facilitating physical office requirements and Commercial Registration in Riyadh.", icon: Globe },
  { title: "Post-Setup Compliance", desc: "Ongoing advisory for ZATCA, GOSI, and Ministry of Human Resources registration.", icon: CheckCircle2 },
];

export default function ForeignInvestorPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Investment</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Foreign Investor <br />
            <span className="text-gold-gradient">MISA Advisory</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Own 100% of your business in Saudi Arabia. We provide the legal roadmap to move from &quot;tasattur&quot; (nominee) arrangements to fully licensed MISA entities.
          </p>
        </div>
      </section>

      {/* Advisory Steps */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MISA_STEPS.map((s) => (
            <div key={s.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <s.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{s.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The Anti-Tasattur Mission */}
      <section className="py-20 md:py-40 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
              Legal <br />
              <span className="text-gold-gradient">Empowerment</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              The Saudi Anti-Concealment Law is strict. Many foreign operators currently work under illegal nominee structures. Namrah Trading specializes in the &quot;Correction Status&quot;—helping you become the legal, registered owner of your Saudi operation.
            </p>
            <div className="space-y-4">
              {[
                "Authorized by the Ministry of Investment (MISA).",
                "Full protection of your capital and intellectual property.",
                "Direct eligibility for government tenders and giga-projects.",
                "Ability to open local corporate bank accounts in your name.",
                "Sponsorship-free operational autonomy."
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
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
              alt="Corporate Riyadh" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
              <p className="font-display font-black text-3xl text-white leading-tight">
                Your License. <br />
                <span className="text-gold">Your Ownership.</span> <br />
                Your Success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Secure Your <br /><span className="text-gold">Saudi Future</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Don&apos;t risk your investment with nominee arrangements. Schedule a confidential consultation with our MISA-authorized advisory team in Riyadh.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Request Advisory Call <ArrowRight size={18} />
            </a>
            <a 
              href="https://wa.me/966503022438"
              className="inline-flex items-center justify-center gap-3 glass-surface border border-white/10 text-white px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              WhatsApp MISA Team
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
