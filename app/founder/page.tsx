import { Metadata } from "next";
import Script from "next/script";
import NextImage from "next/image";

export const metadata: Metadata = {
  title: "Founder & Leadership | Namrah Trading LLC | Saudi Arabia",
  description: "Meet the leadership behind Namrah Trading LLC. Muhammad Shahzad and Talha Javed are committed to Saudi Arabia's industrial and logistics growth. Riyadh-based Saudi LLC.",
  alternates: {
    canonical: "https://namrahtradingllc.com/founder/",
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
      "name": "Founder & Leadership",
      "item": "https://namrahtradingllc.com/founder"
    }
  ]
};

export default function FounderPage() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Leadership</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            The Vision Behind <br />
            <span className="text-gold-gradient">Namrah Trading</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Professionalizing the Saudi industrial landscape through legal transparency, operational excellence, and a commitment to global sourcing standards.
          </p>
        </div>
      </section>

      {/* Founders Grid */}
      <section className="pb-20 md:pb-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Muhammad Shahzad */}
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="relative w-full md:w-80 h-96 rounded-3xl overflow-hidden glass-surface border border-white/10 shrink-0">
              <NextImage 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop" 
                alt="Muhammad Shahzad - Founder of Namrah Trading" 
                fill
                className="object-cover grayscale"
              />
            </div>
            <div className="flex-grow pt-4">
              <h2 className="font-display font-black text-3xl mb-1">Muhammad Shahzad</h2>
              <p className="text-gold font-bold text-sm uppercase tracking-widest mb-6">Co-Founder & CEO</p>
              <div className="text-foreground/60 space-y-6 leading-relaxed text-sm md:text-base">
                <p>
                  With over a decade of experience in the GCC vehicle trading market, Muhammad Shahzad founded Namrah Trading with a singular focus: to bridge the gap between global industrial manufacturing and the specific logistical needs of the Saudi market.
                </p>
                <p>
                  Under his leadership, Namrah has grown from a specialized sourcing agency into a vertically integrated fleet leasing powerhouse with SAR 30M in registered capital.
                </p>
                <p className="italic text-foreground/40 border-l-2 border-gold pl-6 py-2">
                  &quot;Our goal is to build a legacy of trust in the Kingdom. We don&apos;t just sell machines; we provide the operational reliability that keeps Saudi giga-projects on schedule.&quot;
                </p>
              </div>
            </div>
          </div>

          {/* Talha Javed */}
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="relative w-full md:w-80 h-96 rounded-3xl overflow-hidden glass-surface border border-white/10 shrink-0">
              <NextImage 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop" 
                alt="Talha Javed - COO of Namrah Trading" 
                fill
                className="object-cover grayscale"
              />
            </div>
            <div className="flex-grow pt-4">
              <h2 className="font-display font-black text-3xl mb-1">Talha Javed</h2>
              <p className="text-gold font-bold text-sm uppercase tracking-widest mb-6">Co-Founder & COO</p>
              <div className="text-foreground/60 space-y-6 leading-relaxed text-sm md:text-base">
                <p>
                  Talha Javed oversees the operational backbone of Namrah Trading and Gulf Namrah Transport. His expertise in Saudi regulatory compliance and logistics optimization ensures that every asset in our fleet meets the Kingdom&apos;s stringent safety and licensing standards.
                </p>
                <p>
                  He has been instrumental in securing the company&apos;s MISA and REGA licenses, allowing Namrah to offer sophisticated investment advisory and commercial real estate services to international partners.
                </p>
                <p className="italic text-foreground/40 border-l-2 border-gold pl-6 py-2">
                  &quot;Efficiency in the GCC requires local knowledge. We ensure our clients have the right assets and the right legal framework to succeed in a rapidly evolving economy.&quot;
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="py-20 md:py-40 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div>
              <h3 className="font-display font-black text-2xl mb-6">The Namrah Philosophy</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Our leadership team is guided by three core principles that define our interaction with every client and regulatory body.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 className="font-bold text-gold mb-4 uppercase tracking-widest text-xs">01. Regulatory Rigor</h4>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  We maintain zero tolerance for non-compliance. Our leadership ensures every contract, lease, and transaction is audited against the latest Saudi laws.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gold mb-4 uppercase tracking-widest text-xs">02. Asset-First Reliability</h4>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  We believe in owning what we lease. By maintaining a SAR 30M asset base, we provide the financial stability and operational uptime our clients depend on.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gold mb-4 uppercase tracking-widest text-xs">03. Localized Expertise</h4>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Headquartered in Riyadh, we have our fingers on the pulse of the Saudi market, from customs regulations to the specific machinery needs of NEOM and AlUla.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gold mb-4 uppercase tracking-widest text-xs">04. Global Standards</h4>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  We bring international B2B professionalism to the regional market, offering transparent pricing and global sourcing networks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Partner with a <br /><span className="text-gold">Leadership Team You Can Trust</span></h2>
          <p className="text-foreground/60 mb-12 leading-relaxed">
            Discuss your fleet or investment strategy directly with our executive office in Riyadh.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </main>
  );
}
