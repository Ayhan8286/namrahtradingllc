import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Landmark, ShieldCheck, CheckCircle2, ArrowRight, Gavel, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/government",
  "Government & Statutory Solutions",
  "Compliant government fleet leasing in Saudi Arabia. Turnkey public sector vehicle leasing in KSA and government tender fleet supply services. Licensed SAR 30M capital provider."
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
      "name": "Government",
      "item": "https://namrahtradingllc.com/industries/government"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is Namrah Trading registered to participate in government tender fleet supply in KSA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Namrah Trading LLC is fully registered under Commercial Registration CR 1009119360, ZATCA registered (VAT 300067332200003), and holds a capital of SAR 30,000,000, qualifying us as a premium direct partner for statutory bodies."
      }
    },
    {
      "@type": "Question",
      "name": "What compliance guidelines does your public sector vehicle leasing in KSA cover?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "All our vehicles are fully licensed under the Transport General Authority (TGA), carry valid Istimara, and comply with ZATCA tax rules. We strictly avoid nominee configurations, ensuring full alignment with the Saudi Anti-Concealment Law."
      }
    },
    {
      "@type": "Question",
      "name": "How are SLAs for maintenance and breakdown managed under government contracts?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We operate a dedicated response unit through Gulf Namrah. In the event of vehicle downtime, replacement units are mobilized immediately from our central facility in Riyadh to guarantee zero disruption to public services."
      }
    },
    {
      "@type": "Question",
      "name": "Does your government fleet leasing include executive transport options?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we provide high-specification administrative cars and executive sedans for senior officials, alongside utility pickups and high-capacity vans for operational departments."
      }
    }
  ]
};

export default function GovernmentIndustryPage() {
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

      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Government","item":"industries/government"}]} />
      
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Landmark size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Statutory & Public Fleet Solutions</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-8 leading-tight">
            Government Fleet Leasing <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Providing high-availability transport infrastructure for Saudi Arabia's public sector requires absolute compliance, financial capacity, and operational capability. Namrah Trading is a premier provider of **government fleet leasing Saudi Arabia** services, built on a robust corporate foundation. With a registered capital of SAR 30 million, active commercial registrations (CR 1009119360), and ZATCA tax registrations, we act as a trusted contractor for statutory departments and ministries. Our Riyadh-based fleet of over 700 units enables us to fulfill large-scale public mandates, ensuring prompt mobilization and strict adherence to service level agreements.
          </p>
        </div>
      </section>

      {/* Main Grid Content - H2 Questions */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
            <Image 
              src="/assets/localized/government-fleet-hero.jpg"
              alt="Government Fleet Leasing Saudi Arabia" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-white font-display font-black text-2xl uppercase tracking-tighter">Public Sector Aligned</p>
              <p className="text-gold text-xs font-semibold uppercase tracking-wider">CR 1009119360 Compliant</p>
            </div>
          </div>
          
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Public Sector Vehicle Leasing KSA: Aligned with Procurement Regulations
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Government organizations and statutory bodies in Saudi Arabia must operate within strict regulatory standards. Vendor verification, licensing compliance, and fiscal soundness are crucial parameters. Our programs for **public sector vehicle leasing KSA** meet these standards completely.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Through our standard <Link href="/fleet-and-equipment/leasing/" className="text-gold hover:underline">corporate fleet leasing</Link> structures, we provide fully registered, comprehensive-insured fleets. Our contracts are direct, eliminating third-party nominee risks, which ensures zero exposure under anti-tasattur guidelines.
            </p>
            
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Government Tender Fleet Supply: Scale and Mobilization Capacity
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Large-scale public developments require high-volume vehicle allocation. When dealing with a **government tender fleet supply** requirement, Namrah Trading leverages its active inventory of 700+ units. 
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
                Corporate Car Leasing for Public Officials and Administrative Units
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Administrative mobility requires vehicles that are efficient, safe, and modern. We provide municipalities and executive bodies with dedicated <Link href="/fleet-and-equipment/passenger-cars/" className="text-gold hover:underline">corporate car leasing</Link> solutions.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed">
                Our inventory includes executive sedans for ministry heads, mid-sized sedans for administrative personnel, and utility pick-ups for field inspector teams. All vehicles are GCC spec and maintained directly by our sister company, Gulf Namrah.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
                Corporate Governance & Compliance Commitments
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Namrah Trading is physical headquartered at 2829 Al Madinah Al Munawarah Road, Riyadh. We ensure absolute visibility over our financial statements, registration records, and audit logs.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">SAR 30,000,000 Registered Paid-up Capital</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Valid TGA Commercial Operating Card</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Direct Ownership Structures, No Proxy Contracting</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Spec Table */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-8 text-center">
            Public Sector Fleet <span className="text-gold">Specifications</span>
          </h2>
          <div className="overflow-x-auto glass-surface rounded-3xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-gold/10 text-white font-display text-sm md:text-base">
                  <th className="p-6">Vehicle Class</th>
                  <th className="p-6">Primary Spec</th>
                  <th className="p-6">Public Sector Service</th>
                  <th className="p-6">Licensing Level</th>
                </tr>
              </thead>
              <tbody className="text-foreground/70 text-sm divide-y divide-white/5">
                <tr>
                  <td className="p-6 font-semibold text-white">Executive Sedans</td>
                  <td className="p-6">Mercedes-Benz E-Class / Lexus ES</td>
                  <td className="p-6">Ministerial & VIP Transit</td>
                  <td className="p-6">Fully Registered, GCC Spec</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Administrative Cars</td>
                  <td className="p-6">Toyota Camry / Hyundai Elantra</td>
                  <td className="p-6">Field Inspectors & Administrative staff</td>
                  <td className="p-6">MOT & TGA Operating Cards Active</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Utility Vehicles</td>
                  <td className="p-6">Toyota Hilux / Isuzu D-Max 4x2</td>
                  <td className="p-6">Municipal maintenance & operations</td>
                  <td className="p-6">Registered Commercial Pickup</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Public Transit Vans</td>
                  <td className="p-6">Toyota Hiace, 12-15 seater</td>
                  <td className="p-6">Staff shuttle & public sector mobility</td>
                  <td className="p-6">Speed-limiter fitted, TGA Compliant</td>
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
            <HelpCircle className="text-gold" size={32} /> Government Fleet FAQ
          </h2>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Is Namrah Trading registered to participate in government tender fleet supply in KSA?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes. Namrah Trading LLC is fully registered under Commercial Registration CR 1009119360, ZATCA registered (VAT 300067332200003), and holds a capital of SAR 30,000,000, qualifying us as a premium direct partner for statutory bodies.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                What compliance guidelines does your public sector vehicle leasing in KSA cover?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                All our vehicles are fully licensed under the Transport General Authority (TGA), carry valid Istimara, and comply with ZATCA tax rules. We strictly avoid nominee configurations, ensuring full alignment with the Saudi Anti-Concealment Law.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                How are SLAs for maintenance and breakdown managed under government contracts?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                We operate a dedicated response unit through Gulf Namrah. In the event of vehicle downtime, replacement units are mobilized immediately from our central facility in Riyadh to guarantee zero disruption to public services.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Does your government fleet leasing include executive transport options?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes, we provide high-specification administrative cars and executive sedans for senior officials, alongside utility pickups and high-capacity vans for operational departments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <Gavel className="text-gold mx-auto mb-8" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Empower <br /><span className="text-gold">Public Service</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact our government relations team in Riyadh to discuss statutory fleet frameworks, custom specifications, and public tender bids.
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
