import { Metadata } from "next";
import Script from "next/script";
import { Building, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Construction as ConstructionIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Construction Fleet Solutions in Saudi Arabia | Hilux, Excavators, Cranes",
  description: "Fleet and equipment partner for Saudi construction companies and Vision 2030 contractors. Hilux fleets, dump trucks, excavators, cranes — leased, rented, or sourced. Site-ready delivery.",
  alternates: {
    canonical: "https://namrahtradingllc.com/industries/construction/",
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
      "name": "Industries",
      "item": "https://namrahtradingllc.com/industries"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Construction",
      "item": "https://namrahtradingllc.com/industries/construction"
    }
  ]
};

export default function ConstructionIndustryPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Building size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Industries Served</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Building <br />
            <span className="text-gold-gradient">The Giga-Future</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Supplying the heavy machinery and fleet power behind Saudi Arabia&apos;s most ambitious infrastructure projects.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Site-Ready <span className="text-gold">Deployment</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              From NEOM to the Red Sea Global projects, construction in Saudi Arabia requires assets that can withstand extreme environments. Namrah Trading provides the robust machinery and high-clearance pickups essential for site mobilization.
            </p>
            <div className="space-y-4">
              {[
                "Heavy-duty excavators and earthmovers (CAT, Komatsu).",
                "High-capacity lifting cranes for infrastructure.",
                "Site-supervision 4x4 fleets (Hilux, Land Cruiser).",
                "On-site maintenance and operator support.",
                "Compliant mobilization for high-security zones."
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
              src="https://images.pexels.com/photos/159306/construction-site-build-construction-structure-159306.jpeg?auto=compress&cs=tinysrgb&w=1600" 
              alt="Construction Site" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <ConstructionIcon className="text-gold mb-2" size={32} />
              <p className="text-white font-display font-black text-2xl uppercase tracking-tighter">Vision 2030 Ready</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Empower Your <br /><span className="text-gold">Site Operations</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact our construction specialist team to discuss asset mobilization and project-specific leasing terms.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Site Audit <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
