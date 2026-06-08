import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { Landmark, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, TrendingUp, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/property-investment",
  "Property Investment Saudi Arabia | Portfolio Advisory",
  "REGA-licensed property investment advisory in Saudi Arabia. We help corporate and private investors build high-yield real estate portfolios in the Kingdom."
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can foreign companies own property in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Under modern MISA and REGA guidelines, foreign corporate entities holding a valid MISA investment license are permitted to own real estate in KSA for their operational headquarters, industrial warehousing, or authorized commercial developments."
      }
    },
    {
      "@type": "Question",
      "name": "What is the role of a REGA property advisory in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A REGA property advisory ensures that all investment activities comply with KSA's Real Estate General Authority. It handles legal due diligence, title verification, market valuation, and registers transactions to protect investor interests."
      }
    },
    {
      "@type": "Question",
      "name": "What are the expected yields for commercial real estate in Riyadh?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Commercial assets in prime Riyadh districts like Olaya and KAFD typically yield between 7% and 9% annually, driven by strong corporate demand, regional headquarters mandates, and limited supply of Grade-A office spaces."
      }
    },
    {
      "@type": "Question",
      "name": "Are there restrictions on property location for foreign owners in KSA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Foreign property ownership is permitted across most of the Kingdom, with the exception of the holy cities of Makkah and Madinah, where special leasehold or investment fund structures apply instead of direct ownership."
      }
    }
  ]
};

export default function PropertyInvestmentPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Property Investment","item":"investment-services/property-investment"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Landmark size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Capital Growth</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Property Investment <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Build a high-performance real estate portfolio. We offer REGA-licensed property advisory to identify and secure lucrative commercial and industrial investments throughout the Kingdom.
          </p>
        </div>
      </section>

      {/* High Yield Advisory and outlook */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">High-Yield <span className="text-gold">Advisory</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              The Saudi real estate market is entering a golden age of appreciation. Namrah Trading provides the technical and legal oversight required to navigate this landscape safely and profitably. For specific commercial office and industrial logistics requirements, explore our <Link href="/investment-services/commercial-real-estate/" className="text-gold hover:underline">commercial real estate</Link> services.
            </p>
            <div className="space-y-4">
              {[
                "Commercial land bank identification.",
                "High-yield industrial facility acquisition.",
                "Portfolio diversification across KSA provinces.",
                "Joint venture real estate developments.",
                "Yield optimization and property management."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium text-sm md:text-base">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-surface p-10 rounded-[40px] border border-white/10 relative overflow-hidden">
            <TrendingUp className="text-gold mb-6" size={40} />
            <h3 className="font-display font-bold text-2xl mb-4">Market Outlook</h3>
            <p className="text-foreground/50 text-sm mb-12">Riyadh&apos;s commercial sector is seeing unprecedented demand as regional HQs continue to mobilize. We identify the &quot;path of progress&quot; for early-stage capital.</p>
            <div className="space-y-6">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50 text-sm font-display uppercase tracking-widest">Target Districts</span>
                <span className="text-gold font-bold text-sm">Riyadh, Jeddah, NEOM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50 text-sm font-display uppercase tracking-widest">Asset Focus</span>
                <span className="text-gold font-bold text-sm">Industrial / Mixed-Use</span>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-full h-full bg-gold/5 blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* Main Prose Content */}
      <section className="py-16 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="prose prose-invert max-w-none">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Why Invest in Property Investment Saudi Arabia?
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Saudi Arabia is rapidly emerging as a global investment hub, fueled by Vision 2030, infrastructure developments, and significant population growth. Capitalizing on **property investment Saudi Arabia** offers international firms and private offices a way to secure stable, high-yield yields while benefiting from long-term capital appreciation. The Kingdom&apos;s commercial sector is particularly strong, with massive demand for Grade-A office buildings, industrial parks, and mixed-use commercial developments to accommodate the inflow of international corporations.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Understanding Foreign Property Ownership KSA Regulations
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Historically, real estate acquisition by international investors was subject to strict limits. Under current legislation, **foreign property ownership KSA** has been simplified to allow licensed corporate entities to purchase and own properties directly for their operational needs. If your enterprise is setting up a new base, obtaining the appropriate <Link href="/investment-services/foreign-investor-services/" className="text-gold hover:underline">MISA investment license</Link> is the first step to securing legal ownership rights. The registration process must be managed in accordance with local laws to ensure that ownership is fully recorded on Ministry portals.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Targeting Strategic Real Estate Investment Riyadh Projects
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Riyadh is the primary destination for real estate capital in the Kingdom. Engaging in **real estate investment Riyadh** projects allows investors to benefit from the city&apos;s massive expansion. With the regional headquarters mandate requiring foreign companies to set up offices in Riyadh, the demand for commercial developments, office towers, and high-end residential compounds for international professionals is at an all-time high. Our team identifies properties along Riyadh&apos;s main development corridors, ensuring your capital is positioned in the path of growth.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              The Security of a Registered REGA Property Advisory Partner
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Navigating the local real estate market requires strict adherence to regulatory standards. Partnering with a licensed **REGA property advisory** firm ensures that all properties, developers, and transactions are legally verified. Under the Real Estate General Authority guidelines, real estate transactions must be executed through approved contracts and registered platforms, ensuring that your corporate capital is fully protected against non-compliant developments or unauthorized brokers.
            </p>
          </div>
        </div>
      </section>

      {/* Regional Investment Table */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-center mb-10">KSA Property Investment Yields</h2>
          <div className="overflow-x-auto glass-surface rounded-2xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-gold font-display text-sm tracking-wider uppercase">
                  <th className="p-6">Region</th>
                  <th className="p-6">Asset Focus</th>
                  <th className="p-6">Expected Yield (%)</th>
                  <th className="p-6">Primary Growth Driver</th>
                </tr>
              </thead>
              <tbody className="text-foreground/80 text-sm">
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Riyadh Metropolitan</td>
                  <td className="p-6">Grade-A Corporate Offices, Logistics Parks</td>
                  <td className="p-6">7.5% - 9.0%</td>
                  <td className="p-6">Regional Headquarters program, Giga-projects</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Jeddah & West Coast</td>
                  <td className="p-6">Tourism, Commercial Retail, Hospitality</td>
                  <td className="p-6">6.5% - 8.0%</td>
                  <td className="p-6">Red Sea development, tourism expansion</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Eastern Province (Dammam)</td>
                  <td className="p-6">Industrial Yards, Heavy Logistics Centers</td>
                  <td className="p-6">8.0% - 9.5%</td>
                  <td className="p-6">Energy sector expansions, GCC trade links</td>
                </tr>
                <tr className="hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">NEOM / Future Zones</td>
                  <td className="p-6">Smart Infrastructure, Mixed-Use Development</td>
                  <td className="p-6">Speculative (High Growth)</td>
                  <td className="p-6">Government funding, global tech hub status</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Regulated section */}
      <section className="py-20 md:py-32 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <ShieldCheck size={40} className="text-gold mx-auto mb-8" />
          <h2 className="font-display font-black text-2xl md:text-4xl mb-8">Regulated. Licensed. Professional.</h2>
          <p className="text-foreground/60 text-lg leading-relaxed mb-12">
            All property investment advisory is conducted under our REGA license, ensuring full compliance with Saudi real estate laws and investor protection protocols. Namrah Trading LLC, capital SAR 30,000,000, registered office at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891.
          </p>
          <a href="/contact" className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all">Start Portfolio Discussion</a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <HelpCircle size={40} className="text-gold mx-auto mb-4" />
            <h2 className="font-display font-extrabold text-3xl md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-foreground/50 mt-2">Answers to key regulatory and operational questions for property investment in KSA.</p>
          </div>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">Can foreign companies own property in Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Yes. Under modern MISA and REGA guidelines, foreign corporate entities holding a valid MISA investment license are permitted to own real estate in KSA for their operational headquarters, industrial warehousing, or authorized commercial developments.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">What is the role of a REGA property advisory in Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                A REGA property advisory ensures that all investment activities comply with KSA&apos;s Real Estate General Authority. It handles legal due diligence, title verification, market valuation, and registers transactions to protect investor interests.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">What are the expected yields for commercial real estate in Riyadh?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Commercial assets in prime Riyadh districts like Olaya and KAFD typically yield between 7% and 9% annually, driven by strong corporate demand, regional headquarters mandates, and limited supply of Grade-A office spaces.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">Are there restrictions on property location for foreign owners in KSA?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Yes. Foreign property ownership is permitted across most of the Kingdom, with the exception of the holy cities of Makkah and Madinah, where special leasehold or investment fund structures apply instead of direct ownership.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
