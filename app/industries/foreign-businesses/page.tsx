import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Globe, ShieldCheck, CheckCircle2, ArrowRight, Building2, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/foreign-businesses",
  "Fleet and Setup for Foreign Businesses Saudi Arabia | Namrah Trading",
  "Unified fleet and setup for foreign businesses in Saudi Arabia. Turnkey business setup and fleet KSA packages and market entry support in Saudi Arabia. Fully compliant."
);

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
      "name": "Foreign Businesses",
      "item": "https://namrahtradingllc.com/industries/foreign-businesses"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do you offer proxy nominee or tasattur sponsorship services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. We strictly comply with the Saudi Anti-Concealment Law. We do not provide proxy ownership. Instead, we assist foreign companies in obtaining their own legal MISA investment licenses and establishing fully compliant local subsidiaries."
      }
    },
    {
      "@type": "Question",
      "name": "What are the benefits of your turnkey business setup and fleet KSA solutions?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "New foreign entities often struggle to acquire office space or lease vehicle fleets due to a lack of local credit history. We solve this by providing leased vehicles and REGA-compliant commercial real estate under a unified corporate agreement."
      }
    },
    {
      "@type": "Question",
      "name": "What market entry support in Saudi Arabia do you provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We offer comprehensive advisory covering MISA license acquisition, Commercial Registration (CR) issuance, ZATCA tax registrations, commercial real estate sourcing, and fully managed logistics fleet deployment."
      }
    },
    {
      "@type": "Question",
      "name": "Can a foreign business lease a fleet from day one of registration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. By executing a corporate Master Service Agreement with Namrah Trading LLC, foreign enterprises can leverage our local asset ownership to deploy vehicles immediately while their local files are being finalized."
      }
    }
  ]
};

export default function ForeignBusinessIndustryPage() {
  return (
    <main className="min-h-screen bg-background pb-20 text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Foreign Businesses","item":"industries/foreign-businesses"}]} />
      
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Globe size={48} className="text-gold mx-auto mb-6 animate-pulse" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Foreign Investor Gateway</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-8 leading-tight">
            Fleet and Setup for Foreign Businesses <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Entering the rapidly expanding Saudi Arabian market presents tremendous opportunities alongside complex regulatory landscapes. Namrah Trading serves as the premier operational gateway, providing a unified **fleet and setup for foreign businesses Saudi Arabia** solution. As a fully licensed Riyadh-based LLC with SAR 30 million registered capital, CR 1009119360, and deep regulatory expertise, we guide international companies through licensing, real estate sourcing, and logistics fleet deployment. We eliminate the administrative hurdles of market entry, allowing your enterprise to establish operations smoothly, compliantly, and with immediate physical mobility.
          </p>
        </div>
      </section>

      {/* Main Grid Content - H2 Questions */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
            <Image 
              src="/assets/localized/foreign-businesses-hero.jpg"
              alt="Fleet and Setup for Foreign Businesses Saudi Arabia" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-white font-display font-black text-2xl uppercase tracking-tighter">Compliant Entry</p>
              <p className="text-gold text-xs font-semibold uppercase tracking-wider">SAR 30,000,000 Capital Backed</p>
            </div>
          </div>
          
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Market Entry Support Saudi Arabia: Establishing Legal Presence
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Establishing a corporate footprint in Saudi Arabia involves navigating foreign ownership laws under the Ministry of Investment (MISA). Setting up corporate records, obtaining tax registrations (VAT 300067332200003), and opening local bank accounts require expert guidance.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed mb-8">
              We guide your executive team through the process of obtaining a <Link href="/investment-services/foreign-investor-services/" className="text-gold hover:underline">MISA investment license</Link>, ensuring full structural compliance with Saudi Arabia's Anti-Concealment Law and local commercial codes.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Turnkey Business Setup and Fleet KSA: Physical Mobilization
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              A major obstacle for newly incorporated foreign enterprises is securing corporate vehicle fleets. Without localized credit histories or active TGA records, leasing companies often decline applications. Our program for **turnkey business setup and fleet KSA** solves this challenge.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed mb-8">
              Through our <Link href="/fleet-and-equipment/leasing/" className="text-gold hover:underline">corporate fleet leasing</Link> agreements, we provide immediate access to passenger cars, 4x4s, and heavy machinery, fully registered and insured under our local entity.
            </p>
          </div>
        </div>
      </section>

      {/* Second Text Section */}
      <section className="py-12 px-6 border-t border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
                Commercial Real Estate and Office Sourcing in Riyadh
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Under KSA licensing rules, physical offices are required to activate Commercial Registrations (CRs). Sourcing compliant spaces, negotiating leases, and satisfying the Real Estate General Authority (REGA) require localized licensing.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed">
                Our advisory extends to <Link href="/investment-services/commercial-real-estate/" className="text-gold hover:underline">commercial real estate</Link> acquisition, helping you secure compliant office spaces, logistics yards, and commercial accommodations from day one.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
                Why Foreign Investors Choose Namrah Trading
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Namrah Trading is a registered Saudi Arabian LLC (CR 1009119360) physically headquartered at 2829 Al Madinah Al Munawarah Road, Riyadh. We manage our entire operational backend directly.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">MISA Authorized investment advisory licensing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Active fleet of over 700 units for immediate deployment</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Fully compliant with the Saudi Anti-Concealment Law</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Table */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-8 text-center">
            Turnkey Setup & Fleet <span className="text-gold">Packages</span>
          </h2>
          <div className="overflow-x-auto glass-surface rounded-3xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-gold/10 text-white font-display text-sm md:text-base">
                  <th className="p-6">Package Name</th>
                  <th className="p-6">Services Included</th>
                  <th className="p-6">Ideal For</th>
                  <th className="p-6">Compliance Status</th>
                </tr>
              </thead>
              <tbody className="text-foreground/70 text-sm divide-y divide-white/5">
                <tr>
                  <td className="p-6 font-semibold text-white">Market Entry Package</td>
                  <td className="p-6">MISA License, CR registration, ZATCA VAT setup</td>
                  <td className="p-6">New foreign corporations entering KSA</td>
                  <td className="p-6">100% legal, direct ownership framework</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Office & Yard Package</td>
                  <td className="p-6">REGA-compliant office sourcing, yard setup advisory</td>
                  <td className="p-6">Businesses needing physical operations space</td>
                  <td className="p-6">REGA licensed, fully municipal certified</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Corporate Fleet Program</td>
                  <td className="p-6">Sedan and utility 4x4 leasing, Gulf Namrah servicing</td>
                  <td className="p-6">Mobilizing managers, inspectors, and engineers</td>
                  <td className="p-6">TGA registered, comprehensive corporate cover</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Giga-Project Support</td>
                  <td className="p-6">Heavy machinery sourcing, transport trailers, site passes</td>
                  <td className="p-6">Infrastructure and energy sector contractors</td>
                  <td className="p-6">Aramco and Royal Commission safety compliant</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-white/5 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-12 text-center flex items-center justify-center gap-3">
            <HelpCircle className="text-gold" size={32} /> Market Entry FAQ
          </h2>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Do you offer proxy nominee or tasattur sponsorship services?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                No. We strictly comply with the Saudi Anti-Concealment Law. We do not provide proxy ownership. Instead, we assist foreign companies in obtaining their own legal MISA investment licenses and establishing fully compliant local subsidiaries.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                What are the benefits of your turnkey business setup and fleet KSA solutions?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                New foreign entities often struggle to acquire office space or lease vehicle fleets due to a lack of local credit history. We solve this by providing leased vehicles and REGA-compliant commercial real estate under a unified corporate agreement.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                What market entry support in Saudi Arabia do you provide?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                We offer comprehensive advisory covering MISA license acquisition, Commercial Registration (CR) issuance, ZATCA tax registrations, commercial real estate sourcing, and fully managed logistics fleet deployment.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Can a foreign business lease a fleet from day one of registration?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes. By executing a corporate Master Service Agreement with Namrah Trading LLC, foreign enterprises can leverage our local asset ownership to deploy vehicles immediately while their local files are being finalized.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <Building2 className="text-gold mx-auto mb-8 animate-pulse" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Start Your <br /><span className="text-gold">Saudi Chapter</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Partner with a Riyadh-based leader who understands the needs of global corporate standards, international legal compliance, and turnkey logistics.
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
