import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { Clock, MapPin, ShieldCheck, Truck, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/rental",
  "Commercial Vehicle Rental Riyadh | Namrah Trading",
  "Get flexible commercial vehicle rental in Riyadh. Monthly fleet rental in Saudi Arabia and long-term car rental for business in KSA with 100% MOT compliance."
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the typical deployment time for commercial vehicle rental in Riyadh?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For standard vehicles in our active 700+ unit inventory, deployment across Riyadh and surrounding areas takes 24 to 72 hours once contracts are signed and compliance documents are verified."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer monthly fleet rental in Saudi Arabia with custom mileage limits?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Our monthly fleet rental programs are structured with customizable mileage limits tailored to your cargo needs, urban distribution paths, or remote oil-and-gas site travels."
      }
    },
    {
      "@type": "Question",
      "name": "Are replacement vehicles provided in case of breakdown?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. In the event of mechanical breakdown or scheduled maintenance, our sister company, Gulf Namrah, coordinates an immediate replacement vehicle to minimize operational downtime."
      }
    },
    {
      "@type": "Question",
      "name": "Is GCC-wide road coverage available for corporate rental Riyadh clients?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We can issue cross-border permits and authorization documents for GCC travel, subject to project compliance requirements and additional insurance endorsements."
      }
    }
  ]
};

const RENTAL_TYPES = [
  { title: "Project Based", desc: "Rental durations matched to your specific contract timeline, from 1 to 11 months.", icon: Clock },
  { title: "GCC Sourcing", desc: "Immediate access to our 700+ unit inventory across the UAE and Saudi Arabia.", icon: Truck },
  { title: "Site Delivery", desc: "End-to-end logistics including delivery of vehicles and machinery directly to your site.", icon: MapPin },
  { title: "Fully Compliant", desc: "All rental agreements are 100% compliant with KSA Ministry of Transport standards.", icon: ShieldCheck },
];

export default function RentalPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Rental","item":"fleet-and-equipment/rental"}]} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden min-h-[500px] flex items-center justify-center">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <NextImage 
            src="/assets/localized/construction-pickup-fleet.jpg"
            alt="Fleet Background" 
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/20 to-background" />
        </div>

        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-gold/10 blur-[120px] z-0 rounded-full translate-y-[-50%]" />

        {/* Content Layer */}
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Fleet</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Commercial <br />
            <span className="text-gold-gradient">Vehicle Rental Riyadh</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Mobilizing operations quickly requires reliable vehicle resources. Namrah Trading LLC offers top-tier **commercial vehicle rental Riyadh** solutions designed to support rapid scaling, peak-season logistics, and immediate project mobilization. Whether your enterprise needs temporary transport or a reliable **monthly fleet rental Saudi Arabia** program, our fleet of over 700+ GCC-spec units is ready to deploy. Operating from our central depot in Riyadh, we guarantee fully compliant, high-availability transport assets that keep your business moving with zero upfront capital strain.
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {RENTAL_TYPES.map((r) => (
            <div key={r.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <r.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{r.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Copy & H2 Sections */}
      <section className="py-20 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-4xl mx-auto space-y-16">
          
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              High Flexibility with Monthly Fleet Rental Saudi Arabia
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Dynamic commercial environments demand flexible logistics. Our **monthly fleet rental Saudi Arabia** program allows businesses to scale their active vehicles up or down without long-term capital commitments. Unlike standard multi-year leases, short-term and mid-term rentals help you respond to sudden project awards and peak demand cycles.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              Backed by SAR 30,000,000 in capital, Namrah Trading LLC owns a diverse fleet of SUVs, pickup trucks, passenger cars, and heavy machinery, ensuring that you only pay for the assets your project actively uses.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Navigating Regulatory Compliance & Ministry of Transport (MOT) Rules
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              KSA&apos;s commercial transport sector operates under strict oversight. Every commercial vehicle rented through Namrah Trading is 100% compliant with Saudi Ministry of Transport (MOT) regulations, anti-concealment guidelines, and SASO standards.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              As a fully licensed entity (CR 1009119360, VAT 300067332200003), we guarantee all necessary documentation—including Istimara registration and comprehensive commercial insurance—is continuously updated. This protects your enterprise from costly regulatory disruptions and ensures your operational permits remain in excellent standing.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Reliable Support for Long-Term Car Rental for Business KSA
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              For enterprises needing reliable transportation for projects lasting several months, our program for **long-term car rental for business KSA** provides a perfect middle ground. Operating from our main office at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, we serve clients across all regions of Saudi Arabia.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              Scheduled maintenance is managed by our dedicated sister company, Gulf Namrah, minimizing downtime. In the rare event of a mechanical issue, we provide a replacement vehicle within 24 to 48 hours to keep your operations running smoothly.
            </p>
          </div>

          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6 text-white leading-tight">
              Integrated Fleet Solutions: From Rental to Corporate Leasing
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-4">
              Choosing the right rental structure depends on your timeline and fleet objectives. At Namrah Trading, we offer seamless transitions. If your temporary project turns into a multi-year operation, you can easily convert to our <Link href="/fleet-and-equipment/leasing/" className="text-gold hover:underline">corporate fleet leasing</Link> programs to secure lower rates.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed">
              Additionally, if you are looking to liquidate your older corporate cars or procure dedicated equipment, our specialized <Link href="/fleet-and-equipment/buy-and-sell/" className="text-gold hover:underline">fleet remarketing</Link> division handles the end-to-end process.
            </p>
          </div>

        </div>
      </section>

      {/* Rental vs. Purchase Table */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-black text-3xl mb-8 text-center text-white">Rental vs. Purchase Comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 glass-surface">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="p-4 font-display font-bold text-white text-sm">Feature</th>
                  <th className="p-4 font-display font-bold text-gold text-sm">Namrah Commercial Rental</th>
                  <th className="p-4 font-display font-bold text-foreground/70 text-sm">Direct Asset Purchase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm text-foreground/70">
                <tr>
                  <td className="p-4 font-bold text-white">Upfront Capital</td>
                  <td className="p-4 text-gold font-semibold">Zero capital outlay (monthly OpEx)</td>
                  <td className="p-4">High initial cash outlay (CapEx)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Maintenance Cost</td>
                  <td className="p-4">100% included in rental fee</td>
                  <td className="p-4">Internal team overhead, parts, and labor</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Depreciation Risk</td>
                  <td className="p-4">None (Namrah Trading absorbs depreciation)</td>
                  <td className="p-4">High balance-sheet depreciation impact</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Scaling Flexibility</td>
                  <td className="p-4">High (upgrade, downgrade, cancel monthly)</td>
                  <td className="p-4">Low (requires secondary asset disposal)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-white">Compliance & MOT</td>
                  <td className="p-4">Pre-certified, registered & managed by Namrah</td>
                  <td className="p-4">Client must handle and manage all renewals</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Responsive Asset Access */}
      <section className="py-20 md:py-32 px-6 bg-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative h-[600px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
              <NextImage 
                src="/assets/localized/vehicle-registration-guide.jpg"
                alt="Construction Site Fleet" 
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            <div>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
                Responsive <br />
                <span className="text-gold-gradient">Asset Access</span>
              </h2>
              <p className="text-foreground/60 text-lg leading-relaxed mb-8">
                For many giga-projects in the Kingdom, long-term leasing isn&apos;t always the answer. Our rental division provides the flexibility to scale your fleet up or down as project milestones are met.
              </p>
              <div className="space-y-4">
                {[
                  "No long-term capital commitment required.",
                  "Rapid deployment within 48-72 hours across KSA.",
                  "Replacement vehicle guarantee included.",
                  "Simplified monthly billing per project site.",
                  "Full GCC-spec machinery and vehicle inventory."
                ].map((text) => (
                  <div key={text} className="flex gap-4 items-center">
                    <CheckCircle2 className="text-gold shrink-0" size={20} />
                    <span className="text-foreground/70 font-medium">{text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12 p-8 glass-surface rounded-3xl border border-gold/20">
                <p className="text-gold font-bold text-sm mb-2 uppercase tracking-widest">Fleet Monitoring</p>
                <p className="text-foreground/50 text-xs leading-relaxed italic">
                  Every rental unit can be equipped with GPS tracking and telematics through Gulf Namrah Transport, providing real-time visibility into your project operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories for Rental */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-black text-3xl md:text-5xl mb-12 text-white">Rental <span className="text-gold">Inventory</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["SUVs", "Pickups", "Trucks", "Machinery", "Sedans", "Trailers", "Keeta Bikes", "Buses"].map((item) => (
              <div key={item} className="glass-surface p-6 rounded-2xl border border-white/5 hover:border-gold/30 transition-all font-display font-bold text-foreground/70 hover:text-gold uppercase tracking-tighter text-sm">
                {item}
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
              <h4 className="text-white font-bold text-lg mb-2">What is the typical deployment time for commercial vehicle rental in Riyadh?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                For standard vehicles in our active 700+ unit inventory, deployment across Riyadh and surrounding areas takes 24 to 72 hours once contracts are signed and compliance documents are verified.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">Do you offer monthly fleet rental in Saudi Arabia with custom mileage limits?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Yes. Our monthly fleet rental programs are structured with customizable mileage limits tailored to your cargo needs, urban distribution paths, or remote oil-and-gas site travels.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">Are replacement vehicles provided in case of breakdown?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Yes. In the event of mechanical breakdown or scheduled maintenance, our sister company, Gulf Namrah, coordinates an immediate replacement vehicle to minimize operational downtime.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-2">Is GCC-wide road coverage available for corporate rental Riyadh clients?</h4>
              <p className="text-foreground/50 text-sm leading-relaxed">
                Yes. We can issue cross-border permits and authorization documents for GCC travel, subject to project compliance requirements and additional insurance endorsements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Need Assets <br /><span className="text-gold">Immediately?</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Our Riyadh logistics hub is standing by to mobilize your fleet. Discuss your project timeline with us today.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Get Rental Quote <ArrowRight size={18} />
            </a>
            <a 
              href="https://wa.me/966503022438"
              className="inline-flex items-center justify-center gap-3 glass-surface border border-white/10 text-white px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              WhatsApp Dispatch
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
