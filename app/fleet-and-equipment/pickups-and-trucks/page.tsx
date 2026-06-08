import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Truck, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";
import Link from "next/link";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/pickups-and-trucks",
  "Pickups & Light Trucks",
  "B2B pickup and light truck procurement in Saudi Arabia. Supplying Toyota Hilux, Ford Ranger, and Isuzu D-MAX for construction and logistics fleets."
);

export default function PickupsPage() {
  const pickups = inventoryData.filter(item => item.category === "Pickups");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is included in the monthly rate for commercial pickup leasing Saudi Arabia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The monthly lease rate is comprehensive, covering full preventative maintenance, comprehensive commercial insurance, GCC-specification compliance, TGA operations cards, and 24/7 emergency roadside assistance. In case of downtime, replacement vehicles are provided."
        }
      },
      {
        "@type": "Question",
        "name": "Can we configure pickups with site-specific safety equipment for Aramco or SEC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Namrah Trading customizes pickups for site-entry standards. We install beacon lights, roll cages, reflective tapes, safety flags, and fire extinguishers prior to delivery to ensure compliance with Saudi Aramco and SEC safety regulations."
        }
      },
      {
        "@type": "Question",
        "name": "What happens if a pickup or truck in our pickup truck fleet Riyadh encounters issues?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our Riyadh head office coordinates immediate roadside assistance or mobile workshop support. If the vehicle requires workshop repairs, we deploy a replacement truck directly to your site to maintain operational continuity."
        }
      },
      {
        "@type": "Question",
        "name": "Is Namrah Trading a licensed enterprise in Saudi Arabia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Namrah Trading LLC is a fully registered Saudi entity with CR 1009119360 and a capital of SAR 30,000,000. Our offices are located on Al Madinah Al Munawarah Road in Riyadh, allowing us to legally issue ZATCA-compliant invoices (VAT 300067332200003) for corporate leasing."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Pickups & Trucks","item":"fleet-and-equipment/pickups-and-trucks"}]} />
      
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Truck size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Commercial Pickup Leasing <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            In the rapidly expanding industrial and construction landscape of the Kingdom, logistics and site mobility are critical to project success. Namrah Trading LLC is a premier provider of commercial pickup leasing Saudi Arabia, delivering high-payload utility vehicles designed for the most demanding working conditions. From managing a robust pickup truck fleet Riyadh-wide for urban sub-contractors to structured Hilux lease for business KSA programs, we provide reliable transportation assets. As a registered Saudi LLC with SAR 30,000,000 in capital and a comprehensive fleet of over 700+ assets, we stand ready to equip your field teams.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">High Payload</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Engineered for heavy industrial use and cargo transport in rugged zones.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Site Ready</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Equipped with necessary safety features for major construction site access.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Truck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Volume Availability</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Capable of fulfilling large-scale fleet requirements for logistics operators.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Fleet <span className="text-gold">Pickups</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pickups.map((item) => (
              <div key={item.id} className="glass-surface rounded-3xl overflow-hidden border border-white/5 group">
                <div className="h-64 relative overflow-hidden">
                  <NextImage 
                    src={item.image} 
                    alt={item.name} 
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gold text-background text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg">
                      {item.badge}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-display font-bold text-2xl mb-4 text-white">{item.name}</h3>
                  <p className="text-foreground/50 text-sm leading-relaxed mb-8">{item.description}</p>
                  <a 
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing a ${item.name} pickup truck.`)}`}
                    target="_blank"
                    className="w-full bg-white/5 border border-white/10 text-white py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gold hover:text-background hover:border-gold transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={16} /> Inquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Editorial Content Section */}
      <section className="py-20 px-6 border-t border-b border-white/5 bg-white/[0.01]">
        <div className="max-w-4xl mx-auto">
          
          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white">
            Why Commercial Pickup Leasing in Saudi Arabia is Essential for Project Mobility
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            For construction, engineering, and infrastructure projects, pick-up trucks are the ultimate multi-role workhorses. Sourcing a dedicated commercial pickup leasing Saudi Arabia fleet allows your business to scale operations rapidly without locking capital in depreciating assets. This procurement approach is tax-efficient, offering standard deductible operating costs registered under our official ZATCA VAT registration (VAT 300067332200003). By leasing instead of purchasing, project-based companies can align fleet expenses directly with project durations, reducing liability and administrative overhead under a custom <Link href="/fleet-and-equipment/leasing/" className="text-gold hover:underline">business fleet leasing</Link> agreement.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Hilux Lease for Business KSA: The Standard for Site Logistics
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            The Toyota Hilux is globally recognized for its durability, and it serves as the backbone of site operations in Saudi Arabia. With our structured <span className="text-white font-semibold">Hilux lease for business KSA</span> program, companies can source single-cab, double-cab, 2WD, or 4WD Hilux configurations. All vehicles are delivered in full GCC-spec, prepared for high-temperature desert environments. We ensure that every pickup is customized with essential industrial safety configurations, such as safety warning lights, internal roll bars, reflectives, and telematics systems. This ensures immediate approval for access to secure environments such as Saudi Aramco or Royal Commission sites.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Light Truck Leasing Saudi Arabia: Supporting Urban Delivery and Logistics
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Beyond passenger pickups, urban delivery services and light logistics operations require closed box vans, reefers, and flatbed trucks. Our <span className="text-white font-semibold">light truck leasing Saudi Arabia</span> options provide businesses with reliable cargo transit solutions from leading manufacturers like Isuzu and Mitsubishi. Coordinating a <span className="text-white font-semibold">pickup truck fleet Riyadh</span>-wide, we help courier companies, logistics providers, and FMCG distributors maintain constant operations. When cargo-carrying needs scale further, we also offer integrated pathways to transition or add <Link href="/fleet-and-equipment/heavy-trailers/" className="text-gold hover:underline">heavy trailer leasing</Link> solutions to your fleet portfolio.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Namrah’s Operational Infrastructure: Riyadh Head Office & KSA Support
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            We back our vehicles with complete operational security. Headquartered at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, Namrah Trading LLC (CR 1009119360) offers rapid maintenance support and replacement vehicle guarantees. Under our business fleet leasing programs, routine servicing, tire replacements, TGA operational compliance, and regular MVPI inspections are fully managed by our in-house mechanics. In the event of mechanical issues or accidents, our 700+ vehicle fleet ensures that a replacement utility vehicle is mobilized to your site immediately, preventing costly project delays.
          </p>

          {/* Comparison Table */}
          <h3 className="font-display font-bold text-xl mb-4 text-white mt-12">Pickup & Light Truck Specifications</h3>
          <div className="overflow-x-auto my-8 border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Vehicle Class</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Key Models</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Key Features & Applications</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Common Lease Durations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-foreground/80">
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Single/Double Cab Pickup</td>
                  <td className="p-4 text-sm">Toyota Hilux, Ford Ranger</td>
                  <td className="p-4 text-sm">4WD capabilities, cargo bed, Aramco site specs</td>
                  <td className="p-4 text-sm">12 - 48 Months</td>
                </tr>
                <tr className="bg-white/[0.01]">
                  <td className="p-4 text-sm font-semibold text-white">Closed Cargo Van</td>
                  <td className="p-4 text-sm">Hyundai H1, Toyota Hiace</td>
                  <td className="p-4 text-sm">Dry cargo transit, parcel delivery, last-mile logistics</td>
                  <td className="p-4 text-sm">12 - 36 Months</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Light Commercial Truck</td>
                  <td className="p-4 text-sm">Isuzu NPR, Mitsubishi Fuso</td>
                  <td className="p-4 text-sm">3 to 5-ton payload, reefer/chilled or dry cargo bodies</td>
                  <td className="p-4 text-sm">24 - 48 Months</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-3xl mb-12 text-center text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">What is included in the monthly rate for commercial pickup leasing Saudi Arabia?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                The monthly lease rate is comprehensive, covering full preventative maintenance, comprehensive commercial insurance, GCC-specification compliance, TGA operations cards, and 24/7 emergency roadside assistance. In case of downtime, replacement vehicles are provided.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Can we configure pickups with site-specific safety equipment for Aramco or SEC?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes. Namrah Trading customizes pickups for site-entry standards. We install beacon lights, roll cages, reflective tapes, safety flags, and fire extinguishers prior to delivery to ensure compliance with Saudi Aramco and SEC safety regulations.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">What happens if a pickup or truck in our pickup truck fleet Riyadh encounters issues?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Our Riyadh head office coordinates immediate roadside assistance or mobile workshop support. If the vehicle requires workshop repairs, we deploy a replacement truck directly to your site to maintain operational continuity.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Is Namrah Trading a licensed enterprise in Saudi Arabia?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes, Namrah Trading LLC is a fully registered Saudi entity with CR 1009119360 and a capital of SAR 30,000,000. Our offices are located on Al Madinah Al Munawarah Road in Riyadh, allowing us to legally issue ZATCA-compliant invoices (VAT 300067332200003) for corporate leasing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing CTA Section */}
      <section className="mt-20 px-6">
        <div className="max-w-4xl mx-auto text-center glass-surface p-12 md:p-20 rounded-[40px] border border-white/10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-6 leading-tight">Need a Specific <br /><span className="text-gold">Utility Fleet Setup?</span></h2>
          <p className="text-foreground/50 leading-relaxed mb-10">
            If you require specialized light truck bodies, double-cab pickups, or high-volume project logistics assets, our team will source and configure them for you.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Inquire About Custom Fleets
          </a>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </main>
  );
}
