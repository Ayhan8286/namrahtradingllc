import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Bike, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";
import Link from "next/link";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/delivery-bikes",
  "Delivery Bikes (Keeta)",
  "Official Keeta urban delivery bikes for last-mile logistics in the GCC. Specialized fleet leasing and rental for delivery operators in UAE and Saudi Arabia."
);

export default function DeliveryBikesPage() {
  const bikes = inventoryData.filter(item => item.category === "Bikes");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is included in the monthly lease rate for a delivery bike fleet Saudi Arabia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The monthly rate covers complete vehicle maintenance (including oil changes and brake pads), TGA operational cards, third-party commercial insurance, and 24/7 roadside recovery. We also provide replacement bikes during scheduled servicing."
        }
      },
      {
        "@type": "Question",
        "name": "How does Namrah handle motorcycle compliance with TGA regulations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "All our motorcycles are fully registered, GCC-spec, and compliant with TGA regulations for delivery platforms. We issue the required operations cards and ensure cargo boxes meet official safety and size regulations."
        }
      },
      {
        "@type": "Question",
        "name": "Can we brand the delivery boxes and motorcycles under our company logo?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We offer custom branding options for long-term last-mile delivery motorcycle leasing. We can wrap the cargo boxes and vehicle bodywork to match your company's corporate identity prior to fleet delivery."
        }
      },
      {
        "@type": "Question",
        "name": "Where is Namrah Trading located, and do you support food delivery bike rental Riyadh operations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Namrah Trading LLC is based in Riyadh at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District. We offer dedicated food delivery bike rental Riyadh operations and can mobilize large-volume fleets for couriers KSA across the Kingdom."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Delivery Bikes","item":"fleet-and-equipment/delivery-bikes"}]} />
      
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Bike size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Delivery Bike Fleet <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Urban logistics, quick-commerce, and food delivery platforms have transformed consumer behavior across the GCC. Namrah Trading LLC offers the premier solution for delivery bike fleet Saudi Arabia programs, supplying high-performance, purpose-built delivery motorcycles to the Kingdom’s top courier and aggregators. From last-mile delivery motorcycle leasing structures for massive logistics networks to food delivery bike rental Riyadh packages, we support rapid fleet deployment. As a registered Saudi LLC with CR 1009119360 and a capital of SAR 30,000,000, we manage a 700+ commercial fleet that delivers operational scale and full regulatory compliance.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Exclusive Brand</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Official GCC sourcing for Keeta bikes — purpose-built for delivery duty.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Last-Mile Ready</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Configured with delivery boxes and industrial specs for heavy daily use.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Bike className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Rental Packages</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Scalable weekly and monthly rental options for courier aggregators.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Urban <span className="text-gold">Logistics</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((item) => (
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
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing Keeta delivery bikes.`)}`}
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
            Why Scale with a Managed Delivery Bike Fleet in Saudi Arabia?
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            The explosive growth of e-commerce and fast-delivery apps in Riyadh, Jeddah, and Dammam requires highly agile fleet mobility. Traditional vehicle fleets struggle with traffic congestion and high operating costs. Sourcing a dedicated delivery bike fleet Saudi Arabia program allows courier companies and digital platforms to optimize delivery times and dramatically lower cost-per-delivery ratios. By choosing a managed lease instead of individual asset purchases, businesses convert high upfront CAPEX into predictable, ZATCA-compliant operating expenses under our registered VAT 300067332200003, improving balance sheet efficiency under a managed <Link href="/industries/logistics-and-delivery/" className="text-gold hover:underline">last-mile delivery fleet</Link> contract.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Last-Mile Delivery Motorcycle Leasing: Tailored for Q-Commerce
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Quick-commerce platforms and courier aggregators require specialized two-wheel vehicles capable of handling continuous daily operation. Our <span className="text-white font-semibold">last-mile delivery motorcycle leasing</span> packages provide highly durable, fuel-efficient GCC-spec delivery bikes from leading manufacturers (such as Yamaha and Suzuki). Every unit is configured with high-capacity delivery boxes, heavy-duty cargo racks, and advanced GPS tracking systems to integrate with your dispatch software. We handle all registrations and Transport General Authority (TGA) approvals, ensuring your delivery operations comply with national transport regulations.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Food Delivery Bike Rental Riyadh: Empowering Local Courier Aggregators
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            For courier aggregators and food platforms operating in the capital, managing motorcycle uptime is critical. Our <span className="text-white font-semibold">food delivery bike rental Riyadh</span> services are designed to address the challenges of the high-turnover courier industry. By leveraging our massive inventory of logistics-ready motorcycles, aggregators can scale their active <span className="text-white font-semibold">delivery fleet for couriers KSA</span> during peak periods. For operations that also require larger distribution vans or support trucks, we provide integrated avenues to secure <Link href="/fleet-and-equipment/rental/" className="text-gold hover:underline">commercial vehicle rental</Link> packages, creating a unified logistics capability.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Namrah’s Dedicated Maintenance Yard and Operations Infrastructure
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            With over 700+ vehicles under management, Namrah Trading supports two-wheel fleets from our central facility located at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891. Our motorcycle leasing programs include scheduled preventative maintenance, tire replacements, comprehensive commercial insurance, and rapid replacement guarantees. If a delivery motorcycle is damaged or requires servicing, we deploy a replacement bike immediately, ensuring that your last-mile delivery fleet maintains peak service level agreements (SLAs).
          </p>

          {/* Comparison Table */}
          <h3 className="font-display font-bold text-xl mb-4 text-white mt-12">Delivery Bike Fleet Specifications</h3>
          <div className="overflow-x-auto my-8 border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Motorcycle Class</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Representative Models</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Key Features & Box Capacity</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Target Logistics Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-foreground/80">
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Standard Cargo Bike</td>
                  <td className="p-4 text-sm">Yamaha YBR 125 / Suzuki GD110</td>
                  <td className="p-4 text-sm">Fuel-efficient engine, standard insulated box (80L)</td>
                  <td className="p-4 text-sm">Food delivery, pharmacy courier services</td>
                </tr>
                <tr className="bg-white/[0.01]">
                  <td className="p-4 text-sm font-semibold text-white">Heavy-Duty Cargo Bike</td>
                  <td className="p-4 text-sm">Yamaha FZ15 / Honda CB150</td>
                  <td className="p-4 text-sm">Reinforced rear rack, heavy-duty cargo box (100L)</td>
                  <td className="p-4 text-sm">Parcel delivery, multi-drop urban couriers</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Last-Mile Delivery Scooter</td>
                  <td className="p-4 text-sm">Suzuki Address / Yamaha Mio</td>
                  <td className="p-4 text-sm">Automatic transmission, lightweight, 75L cargo box</td>
                  <td className="p-4 text-sm">Fast-food delivery, high-density urban zones</td>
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
              <h4 className="font-display font-bold text-lg text-gold mb-3">What is included in the monthly lease rate for a delivery bike fleet Saudi Arabia?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                The monthly rate covers complete vehicle maintenance (including oil changes and brake pads), TGA operational cards, third-party commercial insurance, and 24/7 roadside recovery. We also provide replacement bikes during scheduled servicing.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">How does Namrah handle motorcycle compliance with TGA regulations?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                All our motorcycles are fully registered, GCC-spec, and compliant with TGA regulations for delivery platforms. We issue the required operations cards and ensure cargo boxes meet official safety and size regulations.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Can we brand the delivery boxes and motorcycles under our company logo?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes. We offer custom branding options for long-term last-mile delivery motorcycle leasing. We can wrap the cargo boxes and vehicle bodywork to match your company's corporate identity prior to fleet delivery.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Where is Namrah Trading located, and do you support food delivery bike rental Riyadh operations?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Namrah Trading LLC is based in Riyadh at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District. We offer dedicated food delivery bike rental Riyadh operations and can mobilize large-volume fleets for couriers KSA across the Kingdom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing CTA Section */}
      <section className="mt-20 px-6">
        <div className="max-w-4xl mx-auto text-center glass-surface p-12 md:p-20 rounded-[40px] border border-white/10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-6 leading-tight">Need a Custom <br /><span className="text-gold">Two-Wheel Delivery Fleet?</span></h2>
          <p className="text-foreground/50 leading-relaxed mb-10">
            If you require specialized electric scooters, customized carrier systems, or high-volume delivery bike quantities, our team can source and configure them for you.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Inquire About Bike Fleets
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
