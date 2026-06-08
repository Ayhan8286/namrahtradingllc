import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Construction, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";
import Link from "next/link";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/heavy-machinery",
  "Heavy Machinery & Construction Equipment",
  "B2B heavy machinery procurement and leasing in Saudi Arabia. Supplying CAT, Komatsu, JCB, and Liebherr equipment for Saudi giga-projects."
);

export default function HeavyMachineryPage() {
  const machinery = inventoryData.filter(item => item.category === "Heavy Machinery");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is included in a heavy equipment rental Riyadh contract with Namrah Trading?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "All heavy machinery rentals include certified third-party TUV safety compliance certificates, scheduled preventative maintenance, third-party commercial insurance, and 24/7 mobile mechanic support. Operator costs can be added based on client preference."
        }
      },
      {
        "@type": "Question",
        "name": "How does Namrah handle mobilization and demobilization of heavy construction machinery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We manage the transport logistics using our dedicated flatbeds and lowbeds. We coordinate transport permits, site-access documentation, and heavy hauling directly to your site, ensuring seamless integration with our heavy trailer leasing solutions."
        }
      },
      {
        "@type": "Question",
        "name": "Are your construction machines certified for Aramco and SABIC project sites?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our machinery inventory is kept in compliance with the highest industrial standards. We provide certified TUV inspection certificates and ensure machines meet specific Aramco, SABIC, and SEC safety specifications."
        }
      },
      {
        "@type": "Question",
        "name": "Is Namrah Trading a licensed heavy machinery dealer in Saudi Arabia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Namrah Trading LLC is a licensed Saudi entity (CR 1009119360) with a capital of SAR 30,000,000. Unlike simple heavy machinery dealers KSA, we offer both direct procurement sourcing and long-term rental/leasing options with ZATCA-compliant invoicing (VAT 300067332200003)."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"Heavy Machinery","item":"fleet-and-equipment/heavy-machinery"}]} />
      
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Construction size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Heavy Equipment Rental <br />
            <span className="text-gold-gradient">Riyadh</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Saudi Arabia's Vision 2030 giga-projects demand unprecedented earthmoving, lifting, and grading capabilities. Namrah Trading LLC is a trusted partner for heavy equipment rental Riyadh, supplying top-tier machinery to developers, civil engineering firms, and municipal builders. From providing flexible excavator rental Riyadh programs to full-scale construction machinery rental Saudi Arabia packages, we ensure that your job sites are equipped with reliable, certified equipment. As a licensed Saudi LLC with CR 1009119360, capital of SAR 30,000,000, and a dedicated machinery division, we provide the scale and regulatory compliance your projects demand.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Project Specific</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Machinery configurations tailored to mining, civil engineering, or infrastructure specs.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Global Brands</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Direct sourcing of CAT, Komatsu, JCB, and Hitachi from global manufacturer networks.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Construction className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Maintenance Pack</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">On-site maintenance and operator support available for remote project zones.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Industrial <span className="text-gold">Machinery</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machinery.map((item) => (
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
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing ${item.name} machinery.`)}`}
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
            The Advantages of Heavy Equipment Rental in Riyadh over Capex Ownership
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Procuring heavy machinery represents one of the largest capital outlays for construction and mining operators. Opting for our heavy equipment rental Riyadh solutions helps businesses conserve capital, eliminate depreciation risks, and avoid high storage costs during project intervals. All rental payments are operational expenses, fully structured to support ZATCA VAT guidelines (VAT 300067332200003) for corporate taxation. Furthermore, by leasing machinery from Namrah, you transfer the risk of mechanical obsolescence, insurance, and third-party certifications (such as TUV approvals) to us, allowing your team to focus entirely on <Link href="/industries/construction/" className="text-gold hover:underline">construction equipment rental</Link> execution.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Flexible Excavator Rental Riyadh Packages for Major Earthmoving Projects
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Excavations form the initial phase of any commercial development. Our <span className="text-white font-semibold">excavator rental Riyadh</span> division offers highly versatile crawler and wheeled excavators from leading global brands, including Caterpillar, Komatsu, and JCB. These machines are optimized for rocky terrains, heavy grading, and pipeline trenching. Each excavator is supplied with certified operators or on a bare-lease basis, depending on your project requirements. Prior to mobilization, every asset undergoes strict pre-delivery inspections to guarantee hydraulic performance, cabin safety, and absolute reliability under extreme KSA desert conditions.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Comprehensive Construction Machinery Rental Saudi Arabia for Giga-Projects
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            From NEOM and the Red Sea Project to Qiddiya and urban developments in Dammam and Jeddah, the scale of infrastructure projects requires a massive equipment footprint. Our <span className="text-white font-semibold">construction machinery rental Saudi Arabia</span> inventory includes wheel loaders, motor graders, bulldozers, soil compactors, and mobile cranes. Beyond supplying specialized machines, we coordinate the <Link href="/fleet-and-equipment/heavy-trailers/" className="text-gold hover:underline">heavy trailer leasing</Link> logistics required to mobilize these massive assets to remote desert sites. This end-to-end mobilization capability distinguishes us from standard <span className="text-white font-semibold">heavy machinery dealers KSA</span> who do not provide logistics and on-site support.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            On-Site Technical Support and Riyadh-Based Operations Center
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Heavy machinery operations cannot tolerate field downtime. Namrah Trading coordinates all machinery servicing from our central yard and offices located at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891. Our heavy machinery leases are backed by 24/7 technical field support and a team of certified diesel mechanics. In the event of hydraulic or engine issues, our mobile workshops arrive on-site within hours. If the asset requires extensive yard repair, we mobilize a replacement machine from our 700+ fleet to ensure your project schedules remain on track.
          </p>

          {/* Comparison Table */}
          <h3 className="font-display font-bold text-xl mb-4 text-white mt-12">Heavy Machinery & Equipment Specifications</h3>
          <div className="overflow-x-auto my-8 border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Equipment Type</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Representative Models</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Core Construction Application</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Operating Weight Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-foreground/80">
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Heavy Crawler Excavator</td>
                  <td className="p-4 text-sm">CAT 320D, Komatsu PC200</td>
                  <td className="p-4 text-sm">Deep excavation, site preparation, quarrying</td>
                  <td className="p-4 text-sm">20 - 24 Tons</td>
                </tr>
                <tr className="bg-white/[0.01]">
                  <td className="p-4 text-sm font-semibold text-white">Heavy Wheel Loader</td>
                  <td className="p-4 text-sm">CAT 966H, Komatsu WA470</td>
                  <td className="p-4 text-sm">Material stockpiling, bulk loading, truck charging</td>
                  <td className="p-4 text-sm">18 - 23 Tons</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Motor Grader</td>
                  <td className="p-4 text-sm">CAT 140K, Mitsubishi MG530</td>
                  <td className="p-4 text-sm">Road grading, leveling, earth leveling operations</td>
                  <td className="p-4 text-sm">15 - 18 Tons</td>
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
              <h4 className="font-display font-bold text-lg text-gold mb-3">What is included in a heavy equipment rental Riyadh contract with Namrah Trading?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                All heavy machinery rentals include certified third-party TUV safety compliance certificates, scheduled preventative maintenance, third-party commercial insurance, and 24/7 mobile mechanic support. Operator costs can be added based on client preference.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">How does Namrah handle mobilization and demobilization of heavy construction machinery?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                We manage the transport logistics using our dedicated flatbeds and lowbeds. We coordinate transport permits, site-access documentation, and heavy hauling directly to your site, ensuring seamless integration with our heavy trailer leasing solutions.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Are your construction machines certified for Aramco and SABIC project sites?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes, our machinery inventory is kept in compliance with the highest industrial standards. We provide certified TUV inspection certificates and ensure machines meet specific Aramco, SABIC, and SEC safety specifications.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Is Namrah Trading a licensed heavy machinery dealer in Saudi Arabia?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes, Namrah Trading LLC is a licensed Saudi entity (CR 1009119360) with a capital of SAR 30,000,000. Unlike simple heavy machinery dealers KSA, we offer both direct procurement sourcing and long-term rental/leasing options with ZATCA-compliant invoicing (VAT 300067332200003).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing CTA Section */}
      <section className="mt-20 px-6">
        <div className="max-w-4xl mx-auto text-center glass-surface p-12 md:p-20 rounded-[40px] border border-white/10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-6 leading-tight">Need Specialized <br /><span className="text-gold">Machinery or Operators?</span></h2>
          <p className="text-foreground/50 leading-relaxed mb-10">
            If you require specialized excavators, cranes, loaders, or customized attachments, our procurement division can source, import, and certify them for you.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Inquire About Machinery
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
