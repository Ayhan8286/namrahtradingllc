import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { Zap, ShieldCheck, CheckCircle2, ArrowRight, Construction, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/oil-gas-and-industrial",
  "Oil and Gas Fleet Rental Saudi Arabia | Namrah Trading",
  "Compliant oil and gas fleet rental in Saudi Arabia. Enterprise industrial vehicle leasing in KSA and specialized 4x4 fleet for oilfield Saudi Arabia operations. Capital backed."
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
      "name": "Oil, Gas & Industrial",
      "item": "https://namrahtradingllc.com/industries/oil-gas-and-industrial"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Are your vehicles pre-approved for Saudi Aramco and Royal Commission sites?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We configure and lease vehicles specifically customized to meet Saudi Aramco and industrial zone safety parameters, including Roll Over Protection Systems (ROPS), tracking units, and spark arrestors."
      }
    },
    {
      "@type": "Question",
      "name": "What are the commercial benefits of industrial vehicle leasing in KSA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Leasing preserves capital, guarantees fixed monthly expenses, and shifts depreciation risk to Namrah Trading. Our contracts are ZATCA compliant and fully eligible for tax deductions as operational expenses."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide dedicated 4x4 fleets for oilfields in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we specialize in high-clearance, heavy-duty 4x4 fleets (Toyota Hilux, Land Cruiser, Isuzu D-Max) built to withstand the extreme temperatures and rough terrains of KSA's remote oilfields."
      }
    },
    {
      "@type": "Question",
      "name": "How is vehicle maintenance handled in remote desert locations?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Through our sister company, Gulf Namrah, we operate dedicated mobile service trucks. In the event of a breakdown, we dispatch mechanics directly to the site, and we provide temporary replacement units to ensure continuity."
      }
    }
  ]
};

export default function OilGasIndustryPage() {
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

      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Oil, Gas & Industrial","item":"industries/oil-gas-and-industrial"}]} />
      
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Zap size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Energy Sector Fleet Partner</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-8 leading-tight">
            Oil and Gas Fleet Rental <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            The upstream and downstream energy sectors in Saudi Arabia operate under some of the most challenging conditions on earth. Namrah Trading provides dedicated **oil and gas fleet rental Saudi Arabia** services, built to comply with Saudi Aramco and industrial city safety standards. Backed by our SAR 30 million registered capital and registered office in Riyadh, we supply customized, explosion-proof, site-pass eligible vehicles. From remote exploration camps to refinery expansion works, our 700+ commercial fleet offers high-clearance 4x4s, safety-fitted SUVs, and heavy machinery to keep your extraction and processing schedules on track.
          </p>
        </div>
      </section>

      {/* Grid Content - H2 Questions */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Extreme Site Operations: Aramco and Industrial City Compliance
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Energy and extraction projects within Saudi Arabia require strict adherence to site safety guidelines. Standard civilian vehicles are not permitted past security checkpoints. Namrah Trading ensures that all leased assets meet Aramco specifications, carrying certified ROPS (Roll Over Protection Systems), spark arrestors, customized emergency kit boxes, and GPS telemetry systems.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed mb-8">
              We manage all licensing, ZATCA tax registrations (VAT 300067332200003), and commercial registrations (CR 1009119360) directly under Namrah Trading LLC, ensuring total legal alignment with the Saudi Anti-Concealment Law.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              4x4 Fleet for Oilfield Saudi Arabia: Navigating the Toughest Terrains
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Moving crews and equipment across desert terrains like the Rub' al Khali (Empty Quarter) demands high-performance, durable vehicles. Our **4x4 fleet for oilfield Saudi Arabia** programs supply custom-rigged pick-ups and utility trucks.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed mb-8">
              Through our <Link href="/fleet-and-equipment/suvs-and-4x4/" className="text-gold hover:underline">SUV fleet leasing</Link> solutions, your geological teams and field managers can operate securely in the most remote areas of the Kingdom.
            </p>
          </div>

          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl">
            <Image 
              src="/assets/localized/oil-gas-industrial-saudi.jpg" 
              alt="Oil and Gas Fleet Rental Saudi Arabia" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-white font-display font-black text-2xl uppercase tracking-tighter">Desert Rig Ready</p>
              <p className="text-gold text-xs font-semibold uppercase tracking-wider">GCC Desert Specification</p>
            </div>
          </div>
        </div>
      </section>

      {/* Second Text Section */}
      <section className="py-12 px-6 border-t border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
                Industrial Vehicle Leasing KSA: Aligning Fleet Logistics with Capex Budgets
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Executing multi-year petrochemical developments requires massive equipment investments. Purchasing assets outright locks up valuable working capital. Our programs for **industrial vehicle leasing KSA** offer fixed operational cost structures that are fully tax-deductible.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed">
                In addition to utility passenger fleets, we source and lease heavy earthmoving equipment. Through our <Link href="/fleet-and-equipment/heavy-machinery/" className="text-gold hover:underline">heavy equipment rental</Link> program, we provide heavy dozers, heavy dumpers, and cranes tailored for pipeline works.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
                Why Energy Leaders Partner with Namrah Trading
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Operating from 2829 Al Madinah Al Munawarah Road, Riyadh, Namrah Trading is backed by a paid-up capital of SAR 30,000,000. We maintain direct control over our vehicle configurations, maintenance quality, and registration protocols.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">100% Asset Direct Ownership (No Intermediaries)</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Sister Company Gulf Namrah Handles remote site servicing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Full Compliance with anti-concealment laws</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs table */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-8 text-center">
            Industrial Fleet <span className="text-gold">Specifications</span>
          </h2>
          <div className="overflow-x-auto glass-surface rounded-3xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-gold/10 text-white font-display text-sm md:text-base">
                  <th className="p-6">Asset Category</th>
                  <th className="p-6">Technical Specifications</th>
                  <th className="p-6">Primary Application</th>
                  <th className="p-6">Safety Compliance</th>
                </tr>
              </thead>
              <tbody className="text-foreground/70 text-sm divide-y divide-white/5">
                <tr>
                  <td className="p-6 font-semibold text-white">Oilfield Pickups</td>
                  <td className="p-6">Double Cab 4x4, Diesel, GCC Cooling</td>
                  <td className="p-6">Crew transfer & tools transport</td>
                  <td className="p-6">ROPS, Spark Arrestor, IVMS ready</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Industrial SUVs</td>
                  <td className="p-6">Toyota Prado / Land Cruiser, 4WD</td>
                  <td className="p-6">Field audits & engineer inspections</td>
                  <td className="p-6">Airbag passenger protection, GCC spec</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Heavy Machinery</td>
                  <td className="p-6">Excavators & Pipe Layers (CAT)</td>
                  <td className="p-6">Pipeline route clearing & trenching</td>
                  <td className="p-6">TUV Nord certified, Zone-1 ready</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Mobile Generators</td>
                  <td className="p-6">50kVA - 500kVA, silent canopy</td>
                  <td className="p-6">Exploration camp power supply</td>
                  <td className="p-6">Spark arrestors, emergency shut-off</td>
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
            <HelpCircle className="text-gold" size={32} /> Industrial Fleet FAQ
          </h2>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Are your vehicles pre-approved for Saudi Aramco and Royal Commission sites?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes. We configure and lease vehicles specifically customized to meet Saudi Aramco and industrial zone safety parameters, including Roll Over Protection Systems (ROPS), tracking units, and spark arrestors.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                What are the commercial benefits of industrial vehicle leasing in KSA?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Leasing preserves capital, guarantees fixed monthly expenses, and shifts depreciation risk to Namrah Trading. Our contracts are ZATCA compliant and fully eligible for tax deductions as operational expenses.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Do you provide dedicated 4x4 fleets for oilfields in Saudi Arabia?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes, we specialize in high-clearance, heavy-duty 4x4 fleets (Toyota Hilux, Land Cruiser, Isuzu D-Max) built to withstand the extreme temperatures and rough terrains of KSA's remote oilfields.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                How is vehicle maintenance handled in remote desert locations?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Through our sister company, Gulf Namrah, we operate dedicated mobile service trucks. In the event of a breakdown, we dispatch mechanics directly to the site, and we provide temporary replacement units to ensure continuity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <Construction className="text-gold mx-auto mb-8 animate-pulse" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Secure Your <br /><span className="text-gold">Industrial Assets</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Contact our industrial specialists to discuss specialized equipment sourcing, Aramco safety configurations, and compliant fleet leasing.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Industrial Audit <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
