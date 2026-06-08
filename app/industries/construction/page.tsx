import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { Building, ShieldCheck, CheckCircle2, ArrowRight, Construction as ConstructionIcon, HelpCircle, HardHat, FileText, Settings } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/construction",
  "Construction Equipment Rental Saudi Arabia | Namrah Trading",
  "Premium construction equipment rental in Saudi Arabia. Turnkey contractor machinery rental in KSA and construction fleet leasing in Riyadh. Partner with a licensed SAR 30M capital LLC."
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
      "name": "Construction",
      "item": "https://namrahtradingllc.com/industries/construction"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What safety standards do your construction equipment rentals meet in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every machine in our fleet undergoes rigorous maintenance and carries third-party safety certifications (TUV Nord, Aramco safety certs). We ensure full compliance with Saudi Aramco and Royal Commission industrial safety standards before deployment."
      }
    },
    {
      "@type": "Question",
      "name": "Does Namrah Trading offer operator services with machinery rentals?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we offer both dry leases (equipment only) and wet leases (equipment with certified, experienced operators). All operators have valid Iqamas, occupational health clearances, and required site entry permits for KSA projects."
      }
    },
    {
      "@type": "Question",
      "name": "How is equipment maintenance handled at remote construction sites?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our sister company, Gulf Namrah, operates mobile workshop units. In the event of a breakdown, we dispatch technical teams immediately from our Riyadh hub. If a machine requires extensive repairs, we arrange a replacement unit to ensure zero site downtime."
      }
    },
    {
      "@type": "Question",
      "name": "What are the commercial terms for construction fleet leasing in Riyadh?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We offer flexible long-term leases ranging from 12 to 60 months. Corporate clients benefit from fixed monthly operational expenses, full compliance with ZATCA tax rules, and customized fleet configurations tailored to specific infrastructure or giga-projects."
      }
    }
  ]
};

export default function ConstructionIndustryPage() {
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
      
      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Construction","item":"industries/construction"}]} />

      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Building size={48} className="text-gold mx-auto mb-6 animate-pulse" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Vision 2030 Contractor Partner</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-8 leading-tight">
            Construction Equipment Rental <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Saudi Arabia’s Vision 2030 is driving an unprecedented boom in infrastructure, from the Red Sea Project to NEOM. Meeting the deadlines of these massive giga-projects requires reliable, high-specification assets. Namrah Trading is the leading provider of premium <strong>construction equipment rental Saudi Arabia</strong> services, offering a robust fleet of site-ready excavators, cranes, dump trucks, and utility vehicles. Our team supports major contractors and development partners with localized machinery, full compliance certifications, and 24/7 remote site support. Backed by our SAR 30 million registered capital and an active fleet of over 700 units, we keep your project moving without administrative friction.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-8 leading-tight">
              Heavy Machinery Mobilization: Overcoming KSA Site Compliance Challenges
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-6">
              Infrastructure construction in Saudi Arabia requires adherence to strict local laws. From safety clearances at Saudi Aramco sites to NEOM gate passes, contractors cannot afford delays. Namrah Trading specializes in site mobilization, ensuring all machinery is fully compliant. We provide TUV-certified operators and machines fitted with standard rollover protection systems (ROPS) and GCC-specific cooling modifications.
            </p>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Through our dedicated <Link href="/fleet-and-equipment/heavy-machinery/" className="text-gold hover:underline">heavy equipment rental</Link> portal, you can source everything from heavy crawler excavators to specialized backhoes, each registered under Namrah Trading LLC (CR 1009119360) and fully VAT compliant (VAT 300067332200003).
            </p>
            
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-8 leading-tight">
              How Namrah Trading Solves Contractor Machinery Rental in KSA
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Operating remote sites in extreme climates like the Empty Quarter or AlUla demands a robust logistical backend. Our <strong>contractor machinery rental KSA</strong> framework addresses this head-on. We maintain a redundant fleet of support assets so that replacement units are always available. Furthermore, we operate under strict anti-concealment laws, offering fully direct corporate agreements that protect your foreign enterprise from legal exposure.
            </p>
          </div>
          
          <div className="relative h-[600px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
            <Image 
              src="/assets/localized/construction-site-hero.jpg"
              alt="Construction Equipment Rental Saudi Arabia" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <ConstructionIcon className="text-gold mb-2" size={32} />
              <p className="text-white font-display font-black text-2xl uppercase tracking-tighter">Vision 2030 Ready</p>
              <p className="text-gold text-xs font-semibold uppercase tracking-wider">700+ Active Fleet Units</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 border-t border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-6 leading-tight">
                Construction Fleet Leasing in Riyadh: Maximizing Capex Efficiency
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                For long-term developmental works, direct ownership of vehicles depreciates capital and limits operational flexibility. Our commercial model for <strong>construction fleet leasing Riyadh</strong> allows engineering firms to structure lease agreements from 12 to 60 months. This converts heavy initial capital expenditure into predictable monthly operating expenses.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed">
                We provide complete transport fleets, including high-capacity passenger vans, <Link href="/fleet-and-equipment/pickups-and-trucks/" className="text-gold hover:underline">commercial pickup leasing</Link> for site engineers, and rugged <Link href="/fleet-and-equipment/heavy-trailers/" className="text-gold hover:underline">heavy trailer leasing</Link> configurations for moving heavy equipment and steel structures between regional hubs.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-6 leading-tight">
                Why Vision 2030 Contractors Trust Namrah Trading
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Namrah Trading is not just a leasing broker; we are the direct asset owners. With registered offices at 2829 Al Madinah Al Munawarah Road, Riyadh, we are physically situated to serve the logistical center of the Kingdom. 
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">SAR 30,000,000 Fully Paid-up Registered Capital</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">TUV Nord & Saudi Aramco Safety Pre-Approvals</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Guaranteed On-Site Breakdown Replacements</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-8 text-center">
            Construction Fleet <span className="text-gold">Specifications & Capabilities</span>
          </h2>
          <div className="overflow-x-auto glass-surface rounded-3xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-gold/10 text-white font-display text-sm md:text-base">
                  <th className="p-6">Asset Category</th>
                  <th className="p-6">Primary Spec</th>
                  <th className="p-6">Application</th>
                  <th className="p-6">Compliance Level</th>
                </tr>
              </thead>
              <tbody className="text-foreground/70 text-sm divide-y divide-white/5">
                <tr>
                  <td className="p-6 font-semibold text-white">Heavy Excavators</td>
                  <td className="p-6">20T - 40T (CAT, Komatsu)</td>
                  <td className="p-6">Earthmoving & Trenching</td>
                  <td className="p-6">TUV Certified, Aramco Approved</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Utility 4x4 Pickups</td>
                  <td className="p-6">Toyota Hilux / Isuzu D-Max</td>
                  <td className="p-6">Site Supervision & Crew Transport</td>
                  <td className="p-6">ROPS Equipped, MOT Licensed</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Heavy Trailers</td>
                  <td className="p-6">Multi-axle Lowbed & Flatbed</td>
                  <td className="p-6">Material & Machinery Transport</td>
                  <td className="p-6">TGA Registered, GCC Spec</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Mobile Cranes</td>
                  <td className="p-6">50T - 150T (Liebherr)</td>
                  <td className="p-6">Structural Lifting</td>
                  <td className="p-6">Third-Party Inspected, Load Certified</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white/5 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-12 text-center flex items-center justify-center gap-3">
            <HelpCircle className="text-gold" size={32} /> Construction Fleet FAQ
          </h2>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                What safety standards do your construction equipment rentals meet in Saudi Arabia?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Every machine in our fleet undergoes rigorous maintenance and carries third-party safety certifications (TUV Nord, Aramco safety certs). We ensure full compliance with Saudi Aramco and Royal Commission industrial safety standards before deployment.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Does Namrah Trading offer operator services with machinery rentals?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes, we offer both dry leases (equipment only) and wet leases (equipment with certified, experienced operators). All operators have valid Iqamas, occupational health clearances, and required site entry permits for KSA projects.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                How is equipment maintenance handled at remote construction sites?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Our sister company, Gulf Namrah, operates mobile workshop units. In the event of a breakdown, we dispatch technical teams immediately from our Riyadh hub. If a machine requires extensive repairs, we arrange a replacement unit to ensure zero site downtime.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                What are the commercial terms for construction fleet leasing in Riyadh?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                We offer flexible long-term leases ranging from 12 to 60 months. Corporate clients benefit from fixed monthly operational expenses, full compliance with ZATCA tax rules, and customized fleet configurations tailored to specific infrastructure or giga-projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Empower Your <br /><span className="text-gold">Site Operations</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact our construction specialist team to discuss asset mobilization, technical specs, and project-specific leasing terms.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Site Audit <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
