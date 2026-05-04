import { Metadata } from "next";
import Script from "next/script";
import { Building2, ShieldCheck, TrendingUp, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Namrah Trading LLC | Saudi Arabia's Integrated Fleet & Investment Partner",
  description: "Riyadh-based Saudi LLC with SAR 30M capital, 700+ vehicle fleet, dual-licensed for trading and transport. Discover Namrah's commitment to compliance, growth, and Vision 2030 partnership.",
  alternates: {
    canonical: "https://namrahtradingllc.com/about/",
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
      "name": "About",
      "item": "https://namrahtradingllc.com/about"
    }
  ]
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/assets/localized/corporate-building-riyadh.jpg" 
            alt="Corporate Building Riyadh" 
            fill
            priority
            className="object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Our Legacy</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Vertically Integrated <br />
            <span className="text-gold-gradient">Saudi Excellence</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-2xl max-w-3xl leading-relaxed">
            Namrah Trading LLC is more than a trading company. We are a foundational partner in Saudi Arabia&apos;s logistics and industrial growth, operating with a fully licensed structure that spans trading, transport, and investment.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl md:text-5xl font-display font-black text-gold mb-2">SAR 30M</p>
            <p className="text-xs uppercase tracking-widest text-foreground/40 font-bold">Registered Capital</p>
          </div>
          <div>
            <p className="text-3xl md:text-5xl font-display font-black text-gold mb-2">700+</p>
            <p className="text-xs uppercase tracking-widest text-foreground/40 font-bold">Fleet Units</p>
          </div>
          <div>
            <p className="text-3xl md:text-5xl font-display font-black text-gold mb-2">2</p>
            <p className="text-xs uppercase tracking-widest text-foreground/40 font-bold">Licensed Entities</p>
          </div>
          <div>
            <p className="text-3xl md:text-5xl font-display font-black text-gold mb-2">Riyadh</p>
            <p className="text-xs uppercase tracking-widest text-foreground/40 font-bold">Headquarters</p>
          </div>
        </div>
      </section>

      {/* Dual Entity Section */}
      <section className="py-20 md:py-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
              A Robust <br />
              <span className="text-gold-gradient">Corporate Structure</span>
            </h2>
            <div className="space-y-8">
              <div className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
                <h3 className="font-display font-bold text-xl mb-4 text-gold">Namrah Trading Company</h3>
                <p className="text-foreground/60 leading-relaxed text-sm">
                  Our primary trading arm, licensed for the wholesale and retail of vehicles, trucks, and heavy machinery. Licensed under CR 1009119360, this entity manages our global sourcing and asset procurement operations.
                </p>
              </div>
              <div className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
                <h3 className="font-display font-bold text-xl mb-4 text-gold">Gulf Namrah Transport Co.</h3>
                <p className="text-foreground/60 leading-relaxed text-sm">
                  The operational heartbeat of our logistics services. Dedicated to specialized transportation, fleet management, and driver services, ensuring full compliance with Saudi Ministry of Transport regulations.
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <Image 
              src="/assets/localized/logistics-operations-saudi.jpg" 
              alt="Logistics Operations Saudi" 
              width={800}
              height={600}
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold/10 blur-3xl rounded-full -z-10" />
          </div>
        </div>
      </section>

      {/* Mission & Vision 2030 */}
      <section className="py-20 md:py-40 px-6 bg-gold/5 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Building2 size={48} className="text-gold mx-auto mb-8" />
          <h2 className="font-display font-extrabold text-3xl md:text-6xl mb-8 leading-tight">
            Aligned with <br />
            <span className="text-gold-gradient">Vision 2030</span>
          </h2>
          <p className="text-foreground/70 text-lg md:text-xl leading-relaxed mb-12">
            Our mission is to empower the Kingdom&apos;s industrial and logistical transformation. By providing ready-to-work fleet solutions and specialized machinery, we directly support the massive infrastructure projects defining the future of Saudi Arabia.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6">
              <ShieldCheck className="text-gold mb-4" size={32} />
              <h4 className="font-bold mb-2">Compliance</h4>
              <p className="text-sm text-foreground/50 leading-relaxed">Strict adherence to the Anti-Concealment Law and all KSA corporate regulations.</p>
            </div>
            <div className="p-6">
              <TrendingUp className="text-gold mb-4" size={32} />
              <h4 className="font-bold mb-2">Growth</h4>
              <p className="text-sm text-foreground/50 leading-relaxed">Scaling alongside the Kingdom&apos;s giga-projects like NEOM, Red Sea, and Qiddiya.</p>
            </div>
            <div className="p-6">
              <Users className="text-gold mb-4" size={32} />
              <h4 className="font-bold mb-2">Partnership</h4>
              <p className="text-sm text-foreground/50 leading-relaxed">Building long-term B2B relationships with foreign and local enterprises.</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-gold rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-gold rounded-full" />
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Our Values</p>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight">
                Integrity is Our <br />
                <span className="text-gold-gradient">Foundation</span>
              </h2>
            </div>
            <p className="text-foreground/40 text-sm max-w-sm leading-relaxed">
              We operate with transparency and professional rigor, ensuring every transaction and lease agreement is legally robust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold font-bold">01</div>
              <div>
                <h4 className="font-display font-bold text-xl mb-3">Anti-Tasattur Commitment</h4>
                <p className="text-foreground/50 text-sm leading-relaxed">
                  We are a 100% compliant Saudi entity. We strictly forbid and actively educate against &quot;tasattur&quot; (nominee ownership) arrangements, ensuring our clients operate legally and safely within the Kingdom.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold font-bold">02</div>
              <div>
                <h4 className="font-display font-bold text-xl mb-3">Asset Quality</h4>
                <p className="text-foreground/50 text-sm leading-relaxed">
                  Every unit in our 700+ fleet undergoes rigorous GCC-spec verification. We source only from reputable global manufacturers to ensure operational uptime for our clients.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold font-bold">03</div>
              <div>
                <h4 className="font-display font-bold text-xl mb-3">Operational Agility</h4>
                <p className="text-foreground/50 text-sm leading-relaxed">
                  Our Riyadh-based team understands the urgency of industrial projects. We offer flexible leasing and rapid deployment to keep your projects on schedule.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold font-bold">04</div>
              <div>
                <h4 className="font-display font-bold text-xl mb-3">Local Knowledge</h4>
                <p className="text-foreground/50 text-sm leading-relaxed">
                  Deep roots in the Saudi market combined with a global sourcing perspective. We bridge the gap between international requirements and local regulations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8">Ready to Partner with a <br /><span className="text-gold">Leader?</span></h2>
            <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
              Contact our Riyadh headquarters today to discuss your fleet, trading, or investment requirements.
            </p>
            <a 
              href="/contact"
              className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Get in Touch
            </a>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/5 blur-[100px] -z-0" />
        </div>
      </section>
    </main>
  );
}
