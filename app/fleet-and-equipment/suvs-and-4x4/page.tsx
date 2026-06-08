import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import NextImage from "next/image";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { Zap, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { inventoryData } from "@/components/inventory-data";
import Link from "next/link";

export const metadata: Metadata = pageMeta(
  "fleet-and-equipment/suvs-and-4x4",
  "SUVs & 4x4",
  "B2B SUV and off-road vehicle procurement in Saudi Arabia. From Land Cruisers and Patrols to luxury Range Rovers, we supply the GCC's preferred 4x4s."
);

export default function SUVsPage() {
  const suvs = inventoryData.filter(item => item.category === "SUVs");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What features are included in a 4x4 lease for business KSA with Namrah Trading?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "All leases include full GCC vehicle specifications, comprehensive commercial insurance, complete Transport General Authority (TGA) licensing, regular maintenance, and 24/7 emergency roadside assistance. We also offer customization for industrial safety requirements, including GPS trackers and site-access modifications."
        }
      },
      {
        "@type": "Question",
        "name": "How does Namrah Trading ensure minimum downtime for leased SUVs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "With our fleet of 700+ vehicles and a Riyadh-based operations center, we offer a rapid-response replacement vehicle policy. If any SUV requires routine servicing or repairs, we supply a replacement vehicle of the same category to ensure your operations are not interrupted."
        }
      },
      {
        "@type": "Question",
        "name": "Are your SUVs and 4x4 vehicles compliant with Aramco and industrial safety standards?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we configure and supply vehicles that meet the stringent safety standards of Saudi Aramco, SEC, and other major industrial regulators, including necessary safety tools, flags, and TGA-compliant operations cards."
        }
      },
      {
        "@type": "Question",
        "name": "Where is Namrah Trading headquartered and what is your legal status?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Namrah Trading LLC is a licensed Saudi LLC with CR 1009119360 and a paid-up capital of SAR 30,000,000. Our registered head office is located at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, allowing us to coordinate fleet operations across the Kingdom."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Fleet & Equipment","item":"fleet-and-equipment"},{"name":"SUVs & 4x4","item":"fleet-and-equipment/suvs-and-4x4"}]} />
      
      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <Zap size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Inventory Category</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            SUV Fleet Leasing <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Operating across the diverse landscapes of the Kingdom requires vehicles that match the ambition of your enterprise. Namrah Trading LLC is the leading provider of SUV fleet leasing Saudi Arabia, equipping businesses with heavy-duty off-road capability and premium executive transport. Whether you require a rugged 4x4 lease for business KSA to traverse desert oil fields, or corporate SUV rental Riyadh packages for urban VIP transport, we offer customized logistics and procurement solutions. As a trusted Saudi LLC with SAR 30,000,000 in capital and a robust fleet of over 700+ vehicles, we deliver compliance, reliability, and scale.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <ShieldCheck className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Desert Ready</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Every unit is configured for high-performance in deep desert and extreme heat.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <CheckCircle2 className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">VIP Specs</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Luxury interior configurations available for royal and executive transport.</p>
          </div>
          <div className="glass-surface p-8 rounded-3xl border border-white/5">
            <Zap className="text-gold mb-6" size={32} />
            <h4 className="font-display font-bold text-xl mb-3">Instant Mobilization</h4>
            <p className="text-foreground/50 text-sm leading-relaxed">Ready-to-drive inventory for immediate project deployment.</p>
          </div>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-black text-2xl md:text-4xl mb-12">Premier <span className="text-gold">4x4 Inventory</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suvs.map((item) => (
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
                    href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello, I am interested in procuring/leasing a ${item.name} SUV.`)}`}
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
            Why Choose SUV Fleet Leasing in Saudi Arabia for Commercial Operations?
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Industrial sites, remote projects, and giga-project developments in the Kingdom demand unmatched passenger safety and off-road mobility. Standard passenger cars cannot handle the unpaved terrains of Neom, Qiddiya, or the Red Sea projects. Opting for SUV fleet leasing Saudi Arabia guarantees that your project managers, engineers, and VIP guests travel safely and reliably. Our SUVs are equipped with high-clearance 4x4 drivetrains, reinforced suspension setups, and robust GCC specifications. Transitioning to a <Link href="/fleet-and-equipment/leasing/" className="text-gold hover:underline">long-term vehicle leasing</Link> model transforms capital-heavy vehicle procurement into manageable monthly operating expenses, freeing up cash flow for core project execution under ZATCA guidelines (VAT 300067332200003).
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Securing a Rugged 4x4 Lease for Business KSA Project Sites
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Project delivery in remote regions of Saudi Arabia requires vehicles that comply with strict industrial safety standards (such as Saudi Aramco safety specs). A dedicated <span className="text-white font-semibold">4x4 lease for business KSA</span> through Namrah Trading ensures that all vehicles are modified with necessary safety equipment, including roll cages, high-visibility flags, fire extinguishers, and GPS tracking. We handle all Transport General Authority (TGA) permits and Balady municipality licensing requirements under our corporate CR 1009119360. Our Riyadh-based head office at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District coordinates direct mobilization of site-ready 4x4 vehicles to any location in the Kingdom.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Corporate SUV Rental Riyadh: VIP and Executive Transportation
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            For executive teams, visiting delegations, and senior managers, our <span className="text-white font-semibold">corporate SUV rental Riyadh</span> service offers premium comfort and presence. We manage a luxury fleet of GCC-spec SUVs, including the Toyota Land Cruiser, Nissan Patrol, and Lexus LX, which provide the high status and security expected in corporate settings. These executive vehicles are ideal for urban transport, ministerial meetings, and long-distance travel between Riyadh, Jeddah, and the Eastern Province. For organizations that need a hybrid fleet combining utility and staff transit, we also provide seamless integrations with our comprehensive <Link href="/fleet-and-equipment/passenger-cars/" className="text-gold hover:underline">corporate car leasing</Link> options.
          </p>

          <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 text-white mt-12">
            Namrah Trading’s Riyadh-Based Support and 700+ Vehicle Network
          </h2>
          <p className="text-foreground/70 leading-relaxed mb-8">
            Maintaining fleet readiness across the Kingdom is the core of our business model. Namrah Trading maintains a fleet of over 700+ vehicles, fully backed by our Riyadh-based maintenance facilities. Every lease comes with comprehensive commercial insurance, routine preventive maintenance, and a zero-downtime replacement vehicle guarantee. If a leased vehicle undergoes maintenance or repair, we deploy an equivalent SUV to your location immediately, ensuring that your field operations or executive transport remains fully operational.
          </p>

          {/* Comparison Table */}
          <h3 className="font-display font-bold text-xl mb-4 text-white mt-12">SUV & 4x4 Fleet Specifications</h3>
          <div className="overflow-x-auto my-8 border border-white/10 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">SUV Class</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Representative Models</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Primary Business Application</th>
                  <th className="p-4 text-sm font-bold text-gold uppercase tracking-wider">Lease Duration Options</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-foreground/80">
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Mid-Size 4x4</td>
                  <td className="p-4 text-sm">Toyota Prado, Ford Explorer</td>
                  <td className="p-4 text-sm">Site engineers, project managers, regional travel</td>
                  <td className="p-4 text-sm">12 - 48 Months</td>
                </tr>
                <tr className="bg-white/[0.01]">
                  <td className="p-4 text-sm font-semibold text-white">Full-Size Utility</td>
                  <td className="p-4 text-sm">Toyota Land Cruiser, Nissan Patrol</td>
                  <td className="p-4 text-sm">Remote site access, Aramco-spec desert transit</td>
                  <td className="p-4 text-sm">12 - 48 Months</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-semibold text-white">Executive Luxury</td>
                  <td className="p-4 text-sm">Range Rover, Lexus LX, Mercedes-Benz G-Class</td>
                  <td className="p-4 text-sm">VIP delegations, board member transport, executive travel</td>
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
              <h4 className="font-display font-bold text-lg text-gold mb-3">What features are included in a 4x4 lease for business KSA with Namrah Trading?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                All leases include full GCC vehicle specifications, comprehensive commercial insurance, complete Transport General Authority (TGA) licensing, regular maintenance, and 24/7 emergency roadside assistance. We also offer customization for industrial safety requirements, including GPS trackers and site-access modifications.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">How does Namrah Trading ensure minimum downtime for leased SUVs?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                With our fleet of 700+ vehicles and a Riyadh-based operations center, we offer a rapid-response replacement vehicle policy. If any SUV requires routine servicing or repairs, we supply a replacement vehicle of the same category to ensure your operations are not interrupted.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Are your SUVs and 4x4 vehicles compliant with Aramco and industrial safety standards?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Yes, we configure and supply vehicles that meet the stringent safety standards of Saudi Aramco, SEC, and other major industrial regulators, including necessary safety tools, flags, and TGA-compliant operations cards.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h4 className="font-display font-bold text-lg text-gold mb-3">Where is Namrah Trading headquartered and what is your legal status?</h4>
              <p className="text-foreground/75 leading-relaxed text-sm">
                Namrah Trading LLC is a licensed Saudi LLC with CR 1009119360 and a paid-up capital of SAR 30,000,000. Our registered head office is located at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, allowing us to coordinate fleet operations across the Kingdom.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing CTA Section */}
      <section className="mt-20 px-6">
        <div className="max-w-4xl mx-auto text-center glass-surface p-12 md:p-20 rounded-[40px] border border-white/10">
          <h2 className="font-display font-bold text-2xl md:text-4xl mb-6 leading-tight">Need a Specific <br /><span className="text-gold">SUV Fleet Setup?</span></h2>
          <p className="text-foreground/50 leading-relaxed mb-10">
            If you require specialized off-road specifications or high-volume SUV quantities, our procurement team can source, customize, and deliver them directly to your project site.
          </p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Fleet Proposal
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
