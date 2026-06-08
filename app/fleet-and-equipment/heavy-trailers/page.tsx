import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Truck, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";
import Link from "next/link";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/heavy-trailers",
  "Heavy Trailers & Trucks",
  "Long-haul transport and heavy trailer procurement in Saudi Arabia. Supplying Mercedes Actros, Volvo FH, and Scania trucks for GCC-wide logistics."
);

export default function HeavyTrailersPage() {
  const trailers = inventoryData.filter(item => item.category === "Trailers");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is included in a heavy trailer leasing Saudi Arabia contract with Namrah?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our lease agreements are comprehensive and cover TGA registration cards, annual MVPI inspections, commercial third-party insurance, routine tire and axle maintenance, and 24/7 emergency roadside recovery. We ensure all equipment is compliant with Ministry of Transport guidelines."
        }
      },
      {
        "@type": "Question",
        "name": "How does Namrah handle maintenance and tire wear on long-haul flatbeds?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tires and brake systems are critical for heavy transport. Namrah Trading schedules preventive inspections at our Riyadh facilities or through mobile teams. Wear-and-tear replacements (such as tires and brake pads) are managed under our standard lease terms."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide specialized lowbed trailers for heavy equipment rental transport?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer specialized lowbed trailer Riyadh options, with capacities ranging from 40 to over 80 tons, complete with hydraulic loading ramps. These are ideal for moving heavy machinery from site to site."
        }
      },
      {
        "@type": "Question",
        "name": "Is Namrah Trading registered for commercial transport invoicing in Saudi Arabia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Namrah Trading LLC holds CR 1009119360 and is registered with ZATCA (VAT 300067332200003) with a paid-up capital of SAR 30,000,000, enabling us to provide fully compliant corporate tax invoices for all transport trailer leasing contracts."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Heavy Trailers","item":"fleet-and-equipment/heavy-trailers"}]} />
      
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Truck size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Heavy Trailer Leasing <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Long-haul logistics and heavy transport form the foundation of Saudi Arabia's industrial expansion. Namrah Trading LLC offers specialized heavy trailer leasing Saudi Arabia solutions, equipping construction, shipping, and logistics companies with heavy-duty hauling assets. Whether your operations require a specialized lowbed trailer Riyadh package for transporting earthmovers, or high-capacity flatbed trailer rental KSA programs for construction materials, we supply fully-certified transport assets. As a licensed Saudi LLC with CR 1009119360 and a paid-up capital of SAR 30,000,000, we manage a 700+ commercial fleet ready to meet your shipping demands.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Long-Haul Endurance</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">High-specification engines built for continuous operation across the GCC highways.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Modular Configs</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Available as standalone tractor units or complete tractor-trailer combinations.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Truck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Fleet Tracking</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Integrated GPS and telematics options for complete fleet visibility.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Logistics <span className="text-gold">Tractors</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trailers.map((item) => (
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
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing a ${item.name} heavy truck.`)}`}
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
            Why Opt for Heavy Trailer Leasing in Saudi Arabia for Supply Chain Operations
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Transporting heavy machinery, industrial goods, and raw materials across the vast expanses of the Kingdom demands rugged tractor-trailers and absolute mechanical reliability. By choosing heavy trailer leasing Saudi Arabia over outright purchase, logistics firms eliminate heavy capital requirements and asset depreciation. Our leasing packages qualify as operating expenses under ZATCA guidelines (ZATCA VAT 300067332200003), enabling tax deductions and improved cash flow management. Additionally, we assume the risks of vehicle maintenance, licensing, and compliance, allowing you to scale your cargo volume dynamically.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            High-Capacity Flatbed Trailer Rental KSA for Bulk Cargo Transit
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Industrial sites and ports across Jeddah, Dammam, and Riyadh depend on constant material flow. Sourcing a <span className="text-white font-semibold">flatbed trailer rental KSA</span> through Namrah Trading ensures that your operations are equipped with high-yield <span className="text-white font-semibold">transport trailer leasing</span> assets. Our flatbed trailers are manufactured with heavy-duty structural steel and equipped with certified lashing points, headboards, and heavy-duty axles. They are ideal for transporting steel structures, cement blocks, piping, and containerized goods. Every trailer is fully GCC-specification compliant and certified by the Transport General Authority (TGA) for inter-city and cross-border transport.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Specialized Lowbed Trailer Riyadh Solutions for Heavy Transport
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Moving construction equipment, heavy machinery, or oversized factory components requires specialized heavy-load engineering. Our <span className="text-white font-semibold">lowbed trailer Riyadh</span> services provide low-chassis trailers designed to transport high-clearance machinery safely. These trailers feature hydraulic ramps, heavy-duty outriggers, and multi-axle steering systems to distribute extreme weight. By combining these trailers with our <Link href="/fleet-and-equipment/pickups-and-trucks/" className="text-gold hover:underline">commercial pickup leasing</Link> options for support vehicles and safety cars, your team can coordinate complex, compliant heavy-haul operations anywhere in the Kingdom.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Namrah Trading's Fleet Infrastructure and 24/7 Roadside Support
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Long-haul logistics cannot afford operational downtime. Namrah Trading operates from its main office at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, coordinating a nation-wide network of maintenance centers and mobile support units. Our 700+ fleet is backed by regular safety audits, certified inspections, and round-the-clock roadside emergency support. If a tractor unit or trailer encounters mechanical failure, we deploy mechanics or provide replacement assets immediately, ensuring your supply chain commitments are met without interruption. For local operations, we also integrate seamlessly with <Link href="/fleet-and-equipment/heavy-machinery/" className="text-gold hover:underline">heavy equipment rental</Link> channels to deliver comprehensive site mobilization.
          </p>

          {/* Comparison Table */}
          <h3 className="font-display font-bold text-xl mb-4 text-white mt-12">Heavy Trailer & Transport Specifications</h3>
          <div className="overflow-x-auto my-8 border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Trailer/Truck Class</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Representative Models</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Core Cargo Application</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Average Cargo Capacity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-foreground/80">
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Flatbed Trailer</td>
                  <td className="p-4 text-sm">13.6m Steel Flatbed (GCC Spec)</td>
                  <td className="p-4 text-sm">Steel, piping, containerized cargo, bulk materials</td>
                  <td className="p-4 text-sm">30 - 45 Tons</td>
                </tr>
                <tr className="bg-white/[0.01]">
                  <td className="p-4 text-sm font-semibold text-white">Lowbed Trailer</td>
                  <td className="p-4 text-sm">3-Axle to 5-Axle Heavy Lowbed</td>
                  <td className="p-4 text-sm">Excavators, bulldozers, transformers, industrial components</td>
                  <td className="p-4 text-sm">40 - 80 Tons</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Heavy Tractor Unit</td>
                  <td className="p-4 text-sm">Mercedes Actros 2040 / Volvo FH 400</td>
                  <td className="p-4 text-sm">Long-haul shipping, transport trailer leasing, GCC logistics</td>
                  <td className="p-4 text-sm">GCWR up to 100 Tons</td>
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
              <h4 className="font-display font-bold text-lg text-gold mb-3">What is included in a heavy trailer leasing Saudi Arabia contract with Namrah?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Our lease agreements are comprehensive and cover TGA registration cards, annual MVPI inspections, commercial third-party insurance, routine tire and axle maintenance, and 24/7 emergency roadside recovery. We ensure all equipment is compliant with Ministry of Transport guidelines.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">How does Namrah handle maintenance and tire wear on long-haul flatbeds?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Tires and brake systems are critical for heavy transport. Namrah Trading schedules preventive inspections at our Riyadh facilities or through mobile teams. Wear-and-tear replacements (such as tires and brake pads) are managed under our standard lease terms.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Do you provide specialized lowbed trailers for heavy equipment rental transport?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes, we offer specialized lowbed trailer Riyadh options, with capacities ranging from 40 to over 80 tons, complete with hydraulic loading ramps. These are ideal for moving heavy machinery from site to site.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Is Namrah Trading registered for commercial transport invoicing in Saudi Arabia?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes. Namrah Trading LLC holds CR 1009119360 and is registered with ZATCA (VAT 300067332200003) with a paid-up capital of SAR 30,000,000, enabling us to provide fully compliant corporate tax invoices for all transport trailer leasing contracts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing CTA Section */}
      <section className="mt-20 px-6">
        <div className="max-w-4xl mx-auto text-center glass-surface p-12 md:p-20 rounded-[40px] border border-white/10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-6 leading-tight">Need a Specific <br /><span className="text-gold">Trailer Configuration?</span></h2>
          <p className="text-foreground/50 leading-relaxed mb-10">
            If you require custom flatbeds, lowbeds, fuel tankers, or specialized bulk trailers, our procurement team can source, clear, and register them under our TGA license.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Inquire About Transport Fleets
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
