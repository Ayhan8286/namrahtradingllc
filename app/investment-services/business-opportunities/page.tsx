import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { Users, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Lightbulb, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/business-opportunities",
  "Business Opportunities in Saudi Arabia | Investment Advisory",
  "Curated joint venture and investment opportunities in the Saudi Arabian industrial and logistics sectors. Partner with verified local entities through Namrah Trading."
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What sectors offer the best business opportunities in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The fastest-growing sectors in Saudi Arabia include industrial manufacturing, logistics and supply chain services, renewable energy support, technology integration, and commercial real estate development, driven by the government's Vision 2030 initiatives."
      }
    },
    {
      "@type": "Question",
      "name": "How do you evaluate businesses for sale KSA to ensure legal compliance?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Evaluating businesses for sale in KSA requires reviewing their Commercial Registration (CR) validity, ZATCA tax filings, GOSI contributions, Saudization status, and checking for any outstanding litigation or regulatory penalties."
      }
    },
    {
      "@type": "Question",
      "name": "Are there high-yield investment opportunities Riyadh has to offer foreign firms?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Riyadh is the economic hub of the Kingdom. The Regional Headquarters (RHQ) program, along with massive logistics expansions, infrastructure developments, and smart city initiatives, provides highly profitable opportunities for international companies."
      }
    },
    {
      "@type": "Question",
      "name": "How does a foreign investor enter a joint venture in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A foreign investor can enter a joint venture by securing a MISA investment license, establishing a joint venture LLC or shareholder agreement with a verified local entity, and registering the new structure with the Ministry of Commerce."
      }
    }
  ]
};

export default function BusinessOpportunitiesPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Business Opportunities","item":"investment-services/business-opportunities"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Lightbulb size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Market Growth</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Business Opportunities <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Discover curated, high-growth joint ventures and strategic industrial projects. We connect international capital with verified local commercial and industrial partnerships across the Kingdom.
          </p>
        </div>
      </section>

      {/* Intro and JV Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 leading-tight">Strategic <span className="text-gold">Joint Ventures</span></h2>
            <p className="text-foreground/60 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
              Namrah Trading identifies and vets investment opportunities where international expertise meets local market demand. We act as the facilitator for verified partnerships. To establish your own entity first, review our guide to <Link href="/investment-services/foreign-investor-services/" className="text-gold hover:underline">foreign business setup</Link> or learn how to <Link href="/investment-services/buy-existing-business/" className="text-gold hover:underline">acquire existing company</Link> operations directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-surface p-12 rounded-[40px] border border-white/10 hover:border-gold/30 transition-all">
              <Users className="text-gold mb-8" size={40} />
              <h3 className="font-display font-bold text-2xl mb-4">Industrial Partnerships</h3>
              <p className="text-foreground/50 text-sm leading-relaxed mb-8">Opportunities for global manufacturing and service firms to partner with established Saudi industrial operators under 100% legal frameworks.</p>
              <ul className="space-y-4">
                {["Giga-Project Supply Chain", "Specialized Logistics JVs", "Renewable Energy Support", "Infrastructure Maintenance"].map(item => (
                  <li key={item} className="flex gap-3 items-center text-white/80 font-medium text-sm">
                    <CheckCircle2 className="text-gold" size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-surface p-12 rounded-[40px] border border-white/10 hover:border-gold/30 transition-all">
              <ShieldCheck className="text-gold mb-8" size={40} />
              <h3 className="font-display font-bold text-2xl mb-4">Market Entry Mandates</h3>
              <p className="text-foreground/50 text-sm leading-relaxed mb-8">Localized investment opportunities for international capital seeking entry into Riyadh&apos;s commercial and logistics landscape.</p>
              <ul className="space-y-4">
                {["REGA-Licensed Property Funds", "Fleet Expansion Capital", "Tech-Logistics Integration", "Government Tender Consortia"].map(item => (
                  <li key={item} className="flex gap-3 items-center text-white/80 font-medium text-sm">
                    <CheckCircle2 className="text-gold" size={16} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main Prose Content */}
      <section className="py-16 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="prose prose-invert max-w-none">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Evaluating Business Opportunities Saudi Arabia
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              The Kingdom represents one of the world&apos;s most dynamic economic frontiers. Driven by Vision 2030 and massive national infrastructure initiatives, **business opportunities Saudi Arabia** span multiple industries, including supply chain logistics, manufacturing, technology, and real estate. International investors can participate in high-yield joint ventures, establish branch offices, or purchase operational businesses to secure immediate market share. Our role is to identify these high-potential setups and ensure they align with your corporate expansion goals.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Unlocking Strategic Investment Opportunities Riyadh
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Riyadh is the commercial epicentre of Saudi Arabia, hosting the vast majority of international corporate headquarters and major financial institutions. Capturing profitable **investment opportunities Riyadh** requires deep local insights and understanding the local regulatory environment, such as the Regional Headquarters (RHQ) licensing guidelines. The city&apos;s expansion is creating massive demand for sub-contracting partners, third-party logistics (3PL) providers, and specialized technology suppliers to support giga-projects like King Salman Park and Qiddiya.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Vetting Operational Businesses for Sale KSA
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              For investors looking for rapid entry without the challenges of greenfield setups, exploring established **businesses for sale KSA** is a highly effective strategy. Buying an active firm provides immediate commercial assets, local customer agreements, and operational history. However, proper due diligence is essential. We facilitate the evaluation of target firms, ensuring their tax filings, employee ratios, and commercial registrations are in full compliance with ZATCA and Ministry of Commerce regulations.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              The Namrah Trading LLC Operational Advantage
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Partnering with Namrah Trading provides your enterprise with the backing of an established corporate leader. We are a registered Saudi LLC with SAR 30,000,000 in capital, headquartered at 2829 Al Madinah Al Munawarah Road, Riyadh. With our own extensive logistics footprint, including a fleet of over 700 vehicles, we understand the day-to-day realities of operating in the Kingdom. We leverage our network to source, vet, and support the most lucrative business opportunities for our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Opportunities Sector Matrix */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-center mb-10">KSA Sector Opportunity Matrix</h2>
          <div className="overflow-x-auto glass-surface rounded-2xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-gold font-display text-sm tracking-wider uppercase">
                  <th className="p-6">Sector</th>
                  <th className="p-6">Growth Outlook</th>
                  <th className="p-6">Key Catalyst</th>
                  <th className="p-6">Capital Focus</th>
                </tr>
              </thead>
              <tbody className="text-foreground/80 text-sm">
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Logistics & Fleet</td>
                  <td className="p-6">Exponential (12%+ CAGR)</td>
                  <td className="p-6">Global supply chain hub integration</td>
                  <td className="p-6">3PL warehousing, fleet expansion</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Industrial Manufacturing</td>
                  <td className="p-6">High (National Industrial Strategy)</td>
                  <td className="p-6">Import substitution, local content mandates</td>
                  <td className="p-6">Specialized machinery, local factories</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Commercial Real Estate</td>
                  <td className="p-6">Strong (Riyadh expansion)</td>
                  <td className="p-6">Regional HQ mandates, Grade-A demand</td>
                  <td className="p-6">Logistics parks, office developments</td>
                </tr>
                <tr className="hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Infrastructure & Site Services</td>
                  <td className="p-6">Unprecedented</td>
                  <td className="p-6">Giga-project site preparation needs</td>
                  <td className="p-6">Heavy machinery, civil engineering</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <HelpCircle size={40} className="text-gold mx-auto mb-4" />
            <h2 className="font-display font-extrabold text-3xl md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-foreground/50 mt-2">Common answers regarding investment routes and business acquisition in KSA.</p>
          </div>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">What sectors offer the best business opportunities in Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                The fastest-growing sectors in Saudi Arabia include industrial manufacturing, logistics and supply chain services, renewable energy support, technology integration, and commercial real estate development, driven by the government&apos;s Vision 2030 initiatives.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">How do you evaluate businesses for sale KSA to ensure legal compliance?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Evaluating businesses for sale in KSA requires reviewing their Commercial Registration (CR) validity, ZATCA tax filings, GOSI contributions, Saudization status, and checking for any outstanding litigation or regulatory penalties.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">Are there high-yield investment opportunities Riyadh has to offer foreign firms?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Yes. Riyadh is the economic hub of the Kingdom. The Regional Headquarters (RHQ) program, along with massive logistics expansions, infrastructure developments, and smart city initiatives, provides highly profitable opportunities for international companies.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">How does a foreign investor enter a joint venture in Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                A foreign investor can enter a joint venture by securing a MISA investment license, establishing a joint venture LLC or shareholder agreement with a verified local entity, and registering the new structure with the Ministry of Commerce.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-40 px-6 bg-white/5 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-black text-3xl md:text-5xl mb-8">Vetted. Local. <span className="text-gold">Compliant.</span></h2>
          <p className="text-foreground/60 text-lg leading-relaxed mb-12">
            Every opportunity in our portfolio has undergone rigorous local due diligence to ensure compliance with Ministry of Investment and Ministry of Commerce standards. Contact Namrah Trading LLC today (CR 1009119360, registered capital SAR 30,000,000) at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request Opportunity Brief <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
