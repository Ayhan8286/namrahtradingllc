import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Car, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";
import Link from "next/link";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/passenger-cars",
  "Passenger Cars & Sedans",
  "B2B passenger car procurement and leasing in Saudi Arabia. GCC-spec sedans from Toyota, Mercedes, BMW, and more for corporate executive fleets."
);

export default function PassengerCarsPage() {
  const cars = inventoryData.filter(item => item.category === "Cars");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is included in the monthly lease rate under corporate car leasing Saudi Arabia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our lease rates are comprehensive and include routine scheduled maintenance, commercial insurance, comprehensive TGA licensing, annual MVPI inspections, and 24/7 roadside assistance across KSA. We also provide replacement vehicles during servicing to keep your business running smoothly."
        }
      },
      {
        "@type": "Question",
        "name": "How does Namrah Trading ensure regulatory compliance for corporate fleets?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "As a licensed Saudi LLC with CR 1009119360 and a capital of SAR 30,000,000, we manage all legal registrations, TGA operational cards, and Balady municipal compliance. Every sedan in our 700+ fleet is fully GCC-spec, eliminating compliance risks for your business."
        }
      },
      {
        "@type": "Question",
        "name": "Can we customize the lease duration for our company car lease KSA program?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide flexible corporate leasing durations ranging from 12 months to 48 months. Terms can be tailored to align with specific project timelines or corporate fiscal years."
        }
      },
      {
        "@type": "Question",
        "name": "Where is Namrah Trading located, and do you support regions outside Riyadh?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our head office is located at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891. While we are Riyadh-based, our network extends across the entire Kingdom, allowing us to support and mobilize fleets in Jeddah, Dammam, and other major industrial hubs."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Passenger Cars & Sedans","item":"fleet-and-equipment/passenger-cars"}]} />
      
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Car size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Corporate Car Leasing <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            As Saudi Arabia accelerates toward Vision 2030, corporate mobility has become a critical operational driver. Namrah Trading LLC offers the premier solution for corporate car leasing Saudi Arabia, providing bespoke fleet management and GCC-spec vehicle logistics. From high-volume sedan fleet leasing Riyadh solutions for field operations to company car lease KSA packages, we ensure your business remains mobile, compliant, and cost-effective. As a licensed Saudi LLC with SAR 30,000,000 in capital and a fleet of over 700+ vehicles, we are the trusted partner for local and multinational enterprise operations.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Full GCC Specs</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Every vehicle is verified for Middle Eastern climate and fuel standards.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Enterprise Ready</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Available for bulk corporate leasing or direct individual procurement.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Car className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Brand Diversity</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">From Toyota reliability to Mercedes-Benz executive luxury.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Available <span className="text-gold">Brands</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((item) => (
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
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing a ${item.name} sedan.`)}`}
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
            Optimizing Capital Allocation with Corporate Car Leasing in Saudi Arabia
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Managing an in-house corporate fleet involves significant capital expenditure (CAPEX) and administrative overhead. By partnering with Namrah Trading LLC for <Link href="/fleet-and-equipment/leasing/" className="text-gold hover:underline">corporate fleet leasing</Link> solutions, businesses can convert unpredictable vehicle ownership costs into a predictable monthly operating expense (OPEX). This financial model is fully compliant with ZATCA regulations, ensuring transparent invoicing under VAT 300067332200003. Corporate leasing allows organizations to preserve capital for core activities while guaranteeing that their workforce is equipped with late-model, reliable sedans. Our customizable lease terms scale alongside your business growth, providing flexibility that traditional purchasing cannot match.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Riyadh-Based Fleet Operations and Comprehensive Maintenance Support
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Operating a large fleet requires robust logistical and technical backing. Namrah Trading operates from its head office at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, positioning us perfectly to support your <span className="text-white font-semibold">sedan fleet leasing Riyadh</span> requirements. Our massive fleet of 700+ vehicles is backed by dedicated maintenance workshops and 24/7 roadside assistance. Under our <span className="text-white font-semibold">company car lease KSA</span> program, every vehicle is subject to strict preventive maintenance schedules. If a vehicle requires servicing or is involved in an accident, Namrah immediately provides a replacement vehicle to ensure your operations experience zero downtime. We handle all routine servicing, tire replacements, and municipal inspections, leaving your team free to focus on business objectives.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Strict Regulatory Compliance and TGA Licensing for KSA Businesses
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            In Saudi Arabia, corporate transportation is subject to strict oversight from the Transport General Authority (TGA) and other municipal bodies. Namrah Trading LLC is a fully licensed operator (CR 1009119360) ensuring complete regulatory compliance. Every sedan in our fleet is fully GCC-specification compliant and carries comprehensive commercial insurance. We manage all registrations, municipal Balady permits, and annual MVPI inspections. By securing your corporate car leasing Saudi Arabia solutions through us, your business avoids the administrative burden and potential regulatory fines associated with non-compliant commercial transportation. We keep complete records of all vehicles, offering audit-ready documentation to simplify your corporate compliance workflows.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Executive Car Leasing Saudi Arabia for Leadership and Professionals
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            For corporate leadership, senior managers, and VIP guests, we offer specialized <span className="text-white font-semibold">executive car leasing Saudi Arabia</span>. Our executive sedan portfolio includes top-tier models from Mercedes-Benz, BMW, and Lexus, alongside high-trim Toyota and Hyundai sedans. These vehicles combine professional aesthetics with maximum comfort and safety features, serving as an extension of your company’s brand image. Beyond executive travel, our sedans are ideal for sales teams, client visits, and daily staff transport. If your operations also require larger utility vehicles, we provide seamless integration with <Link href="/fleet-and-equipment/suvs-and-4x4/" className="text-gold hover:underline">corporate SUV rental</Link> options to cover all personnel requirements.
          </p>

          {/* Comparison Table */}
          <h3 className="font-display font-bold text-xl mb-4 text-white mt-12">Fleet Class & Operational Specifications</h3>
          <div className="overflow-x-auto my-8 border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Vehicle Class</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Representative Models</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Ideal Business Use Case</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Lease Term Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-foreground/80">
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Compact Sedan</td>
                  <td className="p-4 text-sm">Toyota Yaris, Hyundai Accent</td>
                  <td className="p-4 text-sm">Sales representatives, urban courier operations</td>
                  <td className="p-4 text-sm">12 - 36 Months</td>
                </tr>
                <tr className="bg-white/[0.01]">
                  <td className="p-4 text-sm font-semibold text-white">Mid-Size Sedan</td>
                  <td className="p-4 text-sm">Toyota Camry, Hyundai Elantra</td>
                  <td className="p-4 text-sm">Mid-level managers, client site visits</td>
                  <td className="p-4 text-sm">12 - 48 Months</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Executive Luxury</td>
                  <td className="p-4 text-sm">Mercedes-Benz E-Class, BMW 5 Series</td>
                  <td className="p-4 text-sm">Executive car leasing Saudi Arabia, VIP transport</td>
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
              <h4 className="font-display font-bold text-lg text-gold mb-3">What is included in the monthly lease rate under corporate car leasing Saudi Arabia?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Our lease rates are comprehensive and include routine scheduled maintenance, commercial insurance, comprehensive TGA licensing, annual MVPI inspections, and 24/7 roadside assistance across KSA. We also provide replacement vehicles during servicing to keep your business running smoothly.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">How does Namrah Trading ensure regulatory compliance for corporate fleets?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                As a licensed Saudi LLC with CR 1009119360 and a capital of SAR 30,000,000, we manage all legal registrations, TGA operational cards, and Balady municipal compliance. Every sedan in our 700+ fleet is fully GCC-spec, eliminating compliance risks for your business.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Can we customize the lease duration for our company car lease KSA program?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes, we provide flexible corporate leasing durations ranging from 12 months to 48 months. Terms can be tailored to align with specific project timelines or corporate fiscal years.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Where is Namrah Trading located, and do you support regions outside Riyadh?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Our head office is located at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891. While we are Riyadh-based, our network extends across the entire Kingdom, allowing us to support and mobilize fleets in Jeddah, Dammam, and other major industrial hubs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Sourcing Message */}
      <section className="mt-20 px-6">
        <div className="max-w-4xl mx-auto text-center glass-surface p-12 md:p-20 rounded-[40px] border border-white/10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-6 leading-tight">Need a Specific <br /><span className="text-gold">Fleet Configuration?</span></h2>
          <p className="text-foreground/50 leading-relaxed mb-10">
            If you require a specific brand or quantity not listed here, our global procurement team can source, import, and clear any vehicle on your behalf.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Custom Sourcing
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
