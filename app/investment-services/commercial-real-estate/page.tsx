import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { Building2, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, MapPin, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/commercial-real-estate",
  "Commercial Real Estate Riyadh | REGA Advisory",
  "REGA-licensed commercial real estate services in Saudi Arabia. We specialize in industrial land, warehouses, and office spaces for corporate clients in Riyadh."
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What are the rules for foreign commercial property investment Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Foreign companies with a MISA investment license are permitted to own real estate for their own business operations. For development or direct investment purposes, specific capital and licensing thresholds regulated by REGA and MISA must be met."
      }
    },
    {
      "@type": "Question",
      "name": "Why is a REGA real estate advisory necessary in KSA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A REGA-licensed advisory ensures that all transactions, contracts, and valuations comply with the Real Estate General Authority. It protects buyers and lessees from unauthorized brokers and guarantees legal title verification."
      }
    },
    {
      "@type": "Question",
      "name": "How do I secure a warehouse for lease Riyadh with appropriate licensing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Securing a warehouse requires verifying that the property has an active municipal license (Baladiya), conforms to civil defense safety standards, and is zoned for the specific type of goods or logistics activity you plan to operate."
      }
    },
    {
      "@type": "Question",
      "name": "What zones in Riyadh are best for logistics and industrial operations?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Sulay, Mishal, and Janadriyah districts are premier hubs for logistics and industrial warehousing in Riyadh, offering excellent access to major highway networks connecting Riyadh to the eastern and western provinces."
      }
    }
  ]
};

const REGA_FEATURES = [
  { title: "REGA Licensed", desc: "Authorized by the Real Estate General Authority for brokerage and property management.", icon: ShieldCheck },
  { title: "Industrial Focus", desc: "Specializing in warehouses, logistics hubs, and industrial yards for fleet operators.", icon: MapPin },
  { title: "Corporate Leasing", desc: "Negotiating and managing long-term office and facility leases for international firms.", icon: Building2 },
  { title: "Portfolio Advisory", desc: "Strategic advice on commercial property acquisition for long-term capital growth.", icon: CheckCircle2 },
];

export default function CommercialREPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Commercial Real Estate","item":"investment-services/commercial-real-estate"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Investment</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Commercial Real Estate <br />
            <span className="text-gold-gradient">Riyadh</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Secure prime commercial space. We provide professional, REGA-licensed advisory to source and acquire high-performance office buildings, retail units, and logistics yards in Riyadh&apos;s primary economic zones.
          </p>
        </div>
      </section>

      {/* REGA Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REGA_FEATURES.map((f) => (
            <div key={f.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <f.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{f.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Prose Content */}
      <section className="py-16 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="prose prose-invert max-w-none">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Navigating Commercial Real Estate Riyadh for Corporate Operations
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Riyadh is experiencing a rapid demand surge for premium corporate spaces, driven by regional headquarters mandates and major capital inflows. Finding the ideal location for your corporate headquarters or logistics base requires local depth. Acquiring or leasing **commercial real estate Riyadh** assets involves strategic navigation of local zoning, municipal codes, and transportation logistics. Our team specializes in aligning your spatial needs with local regulations, ensuring your physical footprint supports your operational objectives seamlessly.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Regulations for Commercial Property Investment Saudi Arabia
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Participating in **commercial property investment Saudi Arabia** requires close alignment with the Real Estate General Authority (REGA) and the Ministry of Investment (MISA). Foreign corporations establishing a presence must ensure their real estate acquisition aligns with their licensed business activities. For companies looking to expand their footprint or acquire institutional properties for yield, understanding title deed registration, municipal regulations, and corporate tax implications is essential. For more detailed real estate portfolio strategies, you can explore our <Link href="/investment-services/property-investment/" className="text-gold hover:underline">property investment</Link> advisory.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              How a REGA Real Estate Advisory Minimizes Acquisition Risks
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              The Saudi real estate sector is highly regulated. Working with a registered **REGA real estate advisory** partner protects your company from transactions with unauthorized brokers and ensures that all property valuations and contracts are fully binding. Under REGA guidelines, commercial transactions must be logged on official portals, and title deeds must be verified for zoning accuracy to ensure they support the intended commercial or industrial usage. If you are starting your entry journey, we also recommend reviewing our guides on <Link href="/investment-services/foreign-investor-services/" className="text-gold hover:underline">foreign business setup</Link> to ensure your corporate structure matches your real estate assets.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Sourcing the Ideal Warehouse for Lease Riyadh
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              For logistics, industrial, and trading companies, securing a compliant **warehouse for lease Riyadh** is a top operational priority. The warehouse must meet strict Saudi Civil Defense regulations, hold municipal permits, and align with ZATCA electronic billing and inventory standards. Whether you need cold storage, hazardous material facilities, or general dry warehousing, our industrial advisors scout primary hubs like Sulay and Mishal to source properties with optimal highway accessibility.
            </p>
          </div>
        </div>
      </section>

      {/* Asset Specifications Table */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-center mb-10">Riyadh Commercial Asset Profiles</h2>
          <div className="overflow-x-auto glass-surface rounded-2xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-gold font-display text-sm tracking-wider uppercase">
                  <th className="p-6">Asset Type</th>
                  <th className="p-6">Zoning / Use</th>
                  <th className="p-6">Key Riyadh Districts</th>
                  <th className="p-6">Compliance Regulators</th>
                </tr>
              </thead>
              <tbody className="text-foreground/80 text-sm">
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Grade-A Corporate Offices</td>
                  <td className="p-6">Commercial HQ, regional offices</td>
                  <td className="p-6">KAFD, Olaya, Al Faisaliyah</td>
                  <td className="p-6">MOMRA, REGA, Civil Defense</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Logistics Warehouses</td>
                  <td className="p-6">Storage, fulfillment, distribution</td>
                  <td className="p-6">Al Sulay, Mishal, Janadriyah</td>
                  <td className="p-6">Civil Defense, Transport Ministry, Baladiya</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Industrial Land</td>
                  <td className="p-6">Manufacturing plants, yards</td>
                  <td className="p-6">Industrial City 2 & 3, Sudair</td>
                  <td className="p-6">MODON, Ministry of Energy</td>
                </tr>
                <tr className="hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Retail Showrooms</td>
                  <td className="p-6">Wholesale and commercial showrooms</td>
                  <td className="p-6">Al Yasmin, King Abdulaziz Road</td>
                  <td className="p-6">Ministry of Commerce, Baladiya</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Industrial Advantage */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl">
            <Image 
              src="/assets/localized/commercial-real-estate-hero.jpg"
              alt="Industrial Warehouse" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
              Industrial <br />
              <span className="text-gold-gradient">Land & Facilities</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Finding the right base for your operations in Riyadh requires local depth. Our real estate division focuses on the &quot;last-mile&quot; and &quot;heavy-industrial&quot; sectors, identifying land and facilities that align with Ministry of Transport and ZATCA logistics requirements.
            </p>
            <div className="space-y-4">
              {[
                "Authorized property valuation and brokerage.",
                "Warehouse sourcing for logistics aggregators.",
                "Corporate HQ identification in Riyadh's prime zones.",
                "Legal due diligence for property acquisitions.",
                "Facilities management advisory."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium text-sm md:text-base">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <HelpCircle size={40} className="text-gold mx-auto mb-4" />
            <h2 className="font-display font-extrabold text-3xl md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-foreground/50 mt-2">Essential questions regarding property laws and commercial spaces in Riyadh.</p>
          </div>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">What are the rules for foreign commercial property investment Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Foreign companies with a MISA investment license are permitted to own real estate for their own business operations. For development or direct investment purposes, specific capital and licensing thresholds regulated by REGA and MISA must be met.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">Why is a REGA real estate advisory necessary in KSA?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                A REGA-licensed advisory ensures that all transactions, contracts, and valuations comply with the Real Estate General Authority. It protects buyers and lessees from unauthorized brokers and guarantees legal title verification.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">How do I secure a warehouse for lease Riyadh with appropriate licensing?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Securing a warehouse requires verifying that the property has an active municipal license (Baladiya), conforms to civil defense safety standards, and is zoned for the specific type of goods or logistics activity you plan to operate.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">What zones in Riyadh are best for logistics and industrial operations?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                The Sulay, Mishal, and Janadriyah districts are premier hubs for logistics and industrial warehousing in Riyadh, offering excellent access to major highway networks connecting Riyadh to the eastern and western provinces.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Secure Your <br /><span className="text-gold">Physical Footprint</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
            Discuss your industrial or corporate real estate requirements with our REGA-licensed team today. Namrah Trading LLC, registered office: 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891. CR 1009119360, VAT 300067332200003.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Request Property Brief <ArrowRight size={18} />
            </a>
            <a 
              href="https://wa.me/966503022438"
              className="inline-flex items-center justify-center gap-3 glass-surface border border-white/10 text-white px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              WhatsApp Real Estate Team
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
