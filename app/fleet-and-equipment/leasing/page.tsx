import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Calendar, Wrench, FileText, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Corporate Fleet Leasing Saudi Arabia | Namrah Trading",
  description: "Get comprehensive corporate fleet leasing in Saudi Arabia. Long-term vehicle leasing and company car leasing in Riyadh and KSA with full maintenance, compliance, and insurance included.",
  alternates: {
    canonical: "https://namrahtradingllc.com/fleet-and-equipment/leasing/",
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
      "name": "Fleet & Equipment",
      "item": "https://namrahtradingllc.com/fleet-and-equipment"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Corporate Fleet Leasing",
      "item": "https://namrahtradingllc.com/fleet-and-equipment/leasing"
    }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Corporate Fleet Leasing",
  "provider": {
    "@type": "Organization",
    "name": "Namrah Trading LLC"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Saudi Arabia"
  },
  "description": "Long-term fleet leasing in Saudi Arabia from Namrah Trading. Cars, SUVs, pickups, trucks, and machinery with full registration, insurance, and maintenance included."
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the minimum term for corporate fleet leasing in Saudi Arabia with Namrah?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our corporate fleet leasing programs in Saudi Arabia generally feature flexible terms ranging from 12 to 60 months. This allows businesses to align their vehicle lifecycles with ongoing commercial projects and operational cycles."
      }
    },
    {
      "@type": "Question",
      "name": "Are maintenance, registration, and corporate insurance included in the lease?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every lease includes complete preventative maintenance managed by our sister company, Gulf Namrah, along with full Istimara renewals and comprehensive corporate insurance coverage, ensuring maximum operational uptime."
      }
    },
    {
      "@type": "Question",
      "name": "Does Namrah Trading comply with Saudi Ministry of Transport (MOT) regulations?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. Namrah Trading is a licensed LLC (CR 1009119360, VAT 300067332200003) backed by SAR 30,000,000 in capital. All leasing agreements and vehicles are 100% compliant with Saudi MOT regulations and Anti-Concealment laws."
      }
    },
    {
      "@type": "Question",
      "name": "Can we transition from leasing to short-term rental or remarketing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we offer flexible transitions. You can leverage our commercial vehicle rental solutions for short-term project demands or utilize our fleet remarketing services to acquire or dispose of used commercial vehicles."
      }
    }
  ]
};

const FEATURES = [
  { title: "Compliant Framework", desc: "100% legal Saudi leasing contracts that satisfy all Anti-Concealment and Ministry of Transport regulations.", icon: ShieldCheck },
  { title: "Full Maintenance", desc: "Our sister company, Gulf Namrah, handles all scheduled servicing, tires, and repairs to ensure maximum uptime.", icon: Wrench },
  { title: "Registration & Insurance", desc: "We manage all Istimara renewals and provide comprehensive corporate insurance coverage for every unit.", icon: FileText },
  { title: "Flexible Terms", desc: "Custom lease durations ranging from 12 to 60 months, tailored to your corporate project cycles.", icon: Calendar },
];

export default function LeasingPage() {
  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <NextImage 
            src="/assets/localized/corporate-fleet-leasing-ksa.jpg" 
            alt="Corporate Fleet Leasing KSA" 
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Fleet</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Corporate <br />
            <span className="text-gold-gradient">Fleet Leasing Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            In the rapidly expanding economy of the Kingdom, establishing a reliable, high-availability mobility network is essential for corporate success. Namrah Trading LLC offers premier **corporate fleet leasing Saudi Arabia** solutions tailored to meet the strict demands of local enterprises, multi-nationals, and giga-project contractors. By utilizing our customized **business fleet leasing** structures, organizations can optimize their capital allocation, shift liability off balance sheets, and leverage our state-of-the-art vehicles. Based in Riyadh, our licensed LLC structure and extensive logistics network ensure seamless operational readiness.
          </p>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((f) => (
            <div key={f.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <f.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{f.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Copy & H2 Sections */}
      <section className="py-20 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-4xl mx-auto space-y-16">
          
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Capital Efficiency with Operational Lease Vehicles Saudi Arabia
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Modern enterprises operating in the Kingdom are increasingly turning away from capital-intensive direct purchasing. Choosing **operational lease vehicles Saudi Arabia** provides significant balance sheet advantages, transforming heavy upfront capital expenditures (CapEx) into predictable monthly operating expenditures (OpEx). As a prominent fleet partner, Namrah Trading LLC supports your corporate growth with a robust SAR 30,000,000 capital backing.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              By shifting the asset depreciation risk and secondary resale hassle to us, you can reinvest valuable capital directly into your core business operations. Our long-term options let you acquire the exact passenger, SUV, or light commercial vehicle configuration without tying up vital cash flows or credit lines.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Regulatory Excellence & Ministry of Transport (MOT) Compliance
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Operating a commercial fleet in Saudi Arabia requires navigating a complex regulatory landscape. Every vehicle in our 700+ unit fleet meets the rigorous guidelines set by the Saudi Ministry of Transport (MOT) and is fully integrated with KSA’s anti-concealment regulations. As a legally registered entity (CR 1009119360, VAT 300067332200003), we guarantee complete compliance with all local laws.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              Namrah Trading manages every aspect of vehicle administration, including Istimara (registration) renewals, GCC-spec vehicle standards, and comprehensive corporate insurance coverage. This compliance-first model protects your business from administrative delays and severe regulatory penalties on public roads.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Riyadh-Based Support and Integrated Fleet Maintenance
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Operational uptime is the difference between project success and costly delays. With our main office located at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, we provide rapid-response logistics support across all provinces. Scheduled servicing and preventative maintenance are executed by our specialized sister company, Gulf Namrah, keeping your fleet in peak condition.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              Whether you require **company car leasing Riyadh** options for corporate staff or heavy-duty logistics vans for nationwide distribution, our regional workshops and mobile support vans ensure minimal disruption. We also provide replacement vehicle guarantees for any unscheduled breakdowns.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Strategic Asset Customization and Long-Term Vehicle Leasing KSA
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Every business has unique operational needs. Our service for **long-term vehicle leasing KSA** offers unprecedented flexibility in lease structuring. We collaborate closely with your procurement teams to evaluate vehicle requirements, load capacities, and project terrains.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              From custom-branded commercial vans for e-commerce deliveries to premium executive sedans for corporate headquarters, we deliver assets that align with your corporate identity and functional needs. If your business requires shorter mobilization windows or dynamic scaling, you can also explore our options for <Link href="/fleet-and-equipment/rental/" className="text-gold hover:underline">commercial vehicle rental</Link>, or contact us to purchase certified <Link href="/fleet-and-equipment/buy-and-sell/" className="text-gold hover:underline">used commercial vehicles</Link> to optimize your capital structure.
            </p>
          </div>

        </div>
      </section>

      {/* Comparison Section (Tailwind CSS styled Table) */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-black text-3xl mb-8 text-center text-white">Leasing vs. Rental Comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 glass-surface">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="p-4 font-display font-bold text-white text-sm">Feature</th>
                  <th className="p-4 font-display font-bold text-gold text-sm">Corporate Leasing (Long-Term)</th>
                  <th className="p-4 font-display font-bold text-foreground/70 text-sm">Commercial Rental (Short-Term)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm text-foreground/70">
                <tr>
                  <td className="p-4 font-bold text-white">Ideal For</td>
                  <td className="p-4">Annual business operations and corporate fleets</td>
                  <td className="p-4">Temporary projects, seasonal peaks, dynamic mobilization</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Typical Duration</td>
                  <td className="p-4">12 to 60 Months</td>
                  <td className="p-4">1 to 11 Months</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Capital Impact</td>
                  <td className="p-4">Lowest monthly rate, Off-balance sheet OpEx</td>
                  <td className="p-4">Flexible project expenses, zero commitment</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Maintenance</td>
                  <td className="p-4">Fully covered by sister firm Gulf Namrah</td>
                  <td className="p-4">Fully covered (immediate replacement guaranteed)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Customization</td>
                  <td className="p-4">High (allow options for corporate branding/adds)</td>
                  <td className="p-4">Standard factory specifications</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 md:py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
              Operational <br />
              <span className="text-gold-gradient">Excellence</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              At Namrah Trading, we understand that a fleet is the lifeblood of industrial operations. Our leasing model is designed to remove the financial and administrative friction of asset ownership.
            </p>
            <div className="space-y-6">
              {[
                "SAR 30M capital backed asset ownership.",
                "Direct Ministry of Transport compliant logistics.",
                "Riyadh-based rapid response maintenance.",
                "Customized billing and reporting for large fleets."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl">
            <NextImage 
              src="/assets/localized/fleet-inventory-namrah.jpg" 
              alt="Fleet Inventory Namrah" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-white font-display font-black text-4xl">700+</p>
              <p className="text-gold text-xs font-bold uppercase tracking-widest">Active Units in KSA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-black text-3xl mb-12 text-center">Lease Activation <span className="text-gold">Process</span></h2>
          <div className="space-y-4">
            {[
              { step: "01", title: "Requirement Analysis", desc: "We define the vehicle specs, quantities, and operational terrain (Urban vs. Site)." },
              { step: "02", title: "Commercial Proposal", desc: "Tailored monthly rates based on lease duration and mileage expectations." },
              { step: "03", title: "Compliance Verification", desc: "Ensuring all corporate documents (CR, ZATCA) are aligned for the master lease." },
              { step: "04", title: "Fleet Deployment", desc: "Rapid delivery from our Riyadh hub to your specified operational zones." }
            ].map((s) => (
              <div key={s.step} className="flex flex-col md:flex-row gap-6 p-8 rounded-2xl glass-surface border border-white/5 hover:border-gold/20 transition-all">
                <span className="text-3xl font-display font-black text-gold/20">{s.step}</span>
                <div>
                  <h4 className="font-bold text-lg mb-2">{s.title}</h4>
                  <p className="text-foreground/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-black text-3xl mb-12 text-center text-white">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div>
              <h4 className="text-white font-bold text-lg mb-2">What is the minimum term for corporate fleet leasing in Saudi Arabia with Namrah?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Our corporate fleet leasing programs in Saudi Arabia generally feature flexible terms ranging from 12 to 60 months. This allows businesses to align their vehicle lifecycles with ongoing commercial projects and operational cycles.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">Are maintenance, registration, and corporate insurance included in the lease?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Yes. Every lease includes complete preventative maintenance managed by our sister company, Gulf Namrah, along with full Istimara renewals and comprehensive corporate insurance coverage, ensuring maximum operational uptime.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">Does Namrah Trading comply with Saudi Ministry of Transport (MOT) regulations?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Absolutely. Namrah Trading is a licensed LLC (CR 1009119360, VAT 300067332200003) backed by SAR 30,000,000 in capital. All leasing agreements and vehicles are 100% compliant with Saudi MOT regulations and Anti-Concealment laws.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">Can we transition from leasing to short-term rental or remarketing?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Yes, we offer flexible transitions. You can leverage our <Link href="/fleet-and-equipment/rental/" className="text-gold hover:underline">commercial vehicle rental</Link> solutions for short-term project demands or utilize our fleet remarketing services to acquire or dispose of used commercial vehicles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Ready to Optimize <br /><span className="text-gold">Your Fleet?</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact our executive leasing team in Riyadh for a comprehensive fleet analysis and commercial proposal.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Fleet Proposal <ArrowRight size={18} />
          </a>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/5 blur-[100px] -z-10" />
        </div>
      </section>
    </main>
  );
}
