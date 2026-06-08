import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Truck, ShieldCheck, CheckCircle2, ArrowRight, Bike, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/logistics-and-delivery",
  "Logistics Fleet Leasing Saudi Arabia | Namrah Trading",
  "Tailored logistics fleet leasing in Saudi Arabia. Turnkey last-mile delivery fleet in KSA and distribution truck rental in Riyadh. Partner with a licensed SAR 30M capital provider."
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
      "name": "Logistics & Delivery",
      "item": "https://namrahtradingllc.com/industries/logistics-and-delivery"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Are all logistics fleet assets licensed by the Transport General Authority (TGA)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every commercial vehicle in our logistics fleet, from last-mile delivery bikes to heavy-duty trucks, carries valid TGA operating cards and meets Ministry of Transport (MOT) regulatory guidelines."
      }
    },
    {
      "@type": "Question",
      "name": "What is the minimum lease term for logistics fleet leasing in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our corporate logistics leases typically range from 12 to 60 months. We also offer short-term options under commercial vehicle rental agreements to support seasonal peaks, such as Ramadan or major e-commerce events."
      }
    },
    {
      "@type": "Question",
      "name": "Can we apply custom branding and livery to the leased delivery bikes and vans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. We offer complete custom branding, corporate color painting, and customized box integration options for all delivery bikes and commercial logistics vans to align with your corporate identity."
      }
    },
    {
      "@type": "Question",
      "name": "How does Namrah Trading minimize operational downtime for delivery fleets?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Through our sister company, Gulf Namrah, we manage proactive servicing, tire replacements, and routine diagnostics. For unexpected breakdowns, we deploy immediate mobile workshop support or deliver a replacement unit."
      }
    }
  ]
};

export default function LogisticsIndustryPage() {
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

      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Logistics & Delivery","item":"industries/logistics-and-delivery"}]} />
      
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Truck size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Logistics Fleet Partner</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-8 leading-tight">
            Logistics Fleet Leasing <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            The expansion of Saudi Arabia's e-commerce and regional supply networks has created a critical demand for resilient transport solutions. Namrah Trading is the leading partner for **logistics fleet leasing Saudi Arabia**, offering tailored operational frameworks for last-mile delivery, mid-mile distribution, and long-haul transport. Backed by our SAR 30 million registered capital and Riyadh-based dispatch infrastructure, we supply fully TGA-compliant assets that keep supply chains active. Whether you are an international courier expanding in Riyadh or a local distributor, our 700+ commercial fleet guarantees maximum operational uptime.
          </p>
        </div>
      </section>

      {/* Main Grid Content - H2 Questions */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
            <Image 
              src="/assets/localized/logistics-delivery-hero.jpg"
              alt="Logistics Fleet Leasing Saudi Arabia" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-white font-display font-black text-2xl uppercase tracking-tighter">Connecting the Kingdom</p>
              <p className="text-gold text-xs font-semibold uppercase tracking-wider">700+ Active Fleet Units</p>
            </div>
          </div>
          
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Navigating KSA Transport Regulations for Logistics Fleet Leasing
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Establishing a logistics network in Saudi Arabia involves compliance with the Transport General Authority (TGA). Unlicensed vehicles or improper operating cards can result in severe penalties. Namrah Trading eliminates this risk. As a registered Limited Liability Company (CR 1009119360) with a registered capital of SAR 30,000,000, we directly own and license all our transport assets, giving our partners 100% legal coverage.
            </p>
            
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Last-Mile Delivery Fleet Solutions in KSA: Scale with Agility
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Urban centers like Riyadh, Jeddah, and Dammam require highly agile delivery vehicles to handle high-frequency courier operations. Our specialized <Link href="/fleet-and-equipment/delivery-bikes/" className="text-gold hover:underline">delivery bike fleet</Link> options provide urban logistics players the capability to scale up their **last-mile delivery fleet KSA** setups. Every unit is fitted with GCC-spec thermal shields, heavy-duty carriers, and safety features.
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
                Distribution Truck Rental in Riyadh: Hub-to-Hub Transport Sourcing
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Connecting regional distribution centers requires high-volume, reliable mid-mile and long-haul vehicles. To facilitate this, our clients can leverage flexible **distribution truck rental Riyadh** programs. 
              </p>
              <p className="text-foreground/60 text-base leading-relaxed">
                We offer a wide selection of dry and refrigerated box trucks, <Link href="/fleet-and-equipment/pickups-and-trucks/" className="text-gold hover:underline">commercial pickup leasing</Link> for lighter freight requirements, and comprehensive <Link href="/fleet-and-equipment/rental/" className="text-gold hover:underline">commercial vehicle rental</Link> contracts that let logistics managers handle peak season distributions smoothly.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
                Why Namrah Trading is the Leading Logistics Fleet Partner
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Operating from our main office at 2829 Al Madinah Al Munawarah Road, Riyadh, we manage the complete lifecycle of our assets. We carry out regular preventative checks, manage tire rotations, and look after comprehensive insurance renewals.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">TGA and Ministry of Transport (MOT) Compliant Fleet</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Sister Company Gulf Namrah Handles Maintenance</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Direct Ownership Structure Supporting Anti-Concealment Laws</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Comparison Table */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-8 text-center">
            Logistics Fleet <span className="text-gold">Specifications</span>
          </h2>
          <div className="overflow-x-auto glass-surface rounded-3xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-gold/10 text-white font-display text-sm md:text-base">
                  <th className="p-6">Vehicle Category</th>
                  <th className="p-6">Specs & Fuel Type</th>
                  <th className="p-6">Ideal Service</th>
                  <th className="p-6">Licensing Status</th>
                </tr>
              </thead>
              <tbody className="text-foreground/70 text-sm divide-y divide-white/5">
                <tr>
                  <td className="p-6 font-semibold text-white">Delivery Bikes</td>
                  <td className="p-6">125cc - 150cc, Manual/Auto</td>
                  <td className="p-6">Last-Mile Urban Courier & Food Delivery</td>
                  <td className="p-6">TGA Licensed with Custom Box Plates</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Light Commercial Vans</td>
                  <td className="p-6">Refrigerated / Dry cargo, 1.5T payload</td>
                  <td className="p-6">E-commerce Deliveries & Grocery Distribution</td>
                  <td className="p-6">TGA Registered, Comprehensive Insurance</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Medium Duty Trucks</td>
                  <td className="p-6">3T - 5T payload, tail-lift equipped</td>
                  <td className="p-6">Mid-Mile Distribution & Warehouse Transfer</td>
                  <td className="p-6">Operating Card Active, MOT Registered</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Heavy Tractor Units</td>
                  <td className="p-6">4x2 & 6x4 Volvo/Mercedes-Benz</td>
                  <td className="p-6">Inter-City Freight and Trailer Haulage</td>
                  <td className="p-6">GCC Spec, Heavy TGA Cards Active</td>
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
            <HelpCircle className="text-gold" size={32} /> Logistics Fleet FAQ
          </h2>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Are all logistics fleet assets licensed by the Transport General Authority (TGA)?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes. Every commercial vehicle in our logistics fleet, from last-mile delivery bikes to heavy-duty trucks, carries valid TGA operating cards and meets Ministry of Transport (MOT) regulatory guidelines.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                What is the minimum lease term for logistics fleet leasing in Saudi Arabia?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Our corporate logistics leases typically range from 12 to 60 months. We also offer short-term options under commercial vehicle rental agreements to support seasonal peaks, such as Ramadan or major e-commerce events.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Can we apply custom branding and livery to the leased delivery bikes and vans?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Absolutely. We offer complete custom branding, corporate color painting, and customized box integration options for all delivery bikes and commercial logistics vans to align with your corporate identity.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                How does Namrah Trading minimize operational downtime for delivery fleets?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Through our sister company, Gulf Namrah, we manage proactive servicing, tire replacements, and routine diagnostics. For unexpected breakdowns, we deploy immediate mobile workshop support or deliver a replacement unit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <Bike className="text-gold mx-auto mb-8" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Optimize Your <br /><span className="text-gold">Logistics Chain</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discuss your fleet volume requirements, branding specs, and delivery zones with our logistics specialist team today.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Fleet Proposal <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
