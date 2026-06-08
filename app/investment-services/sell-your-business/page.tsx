import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { TrendingUp, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Users, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/sell-your-business",
  "Sell Your Business | Saudi Arabia Exit Advisory",
  "Divestment and exit advisory for Saudi-based business owners. We connect sellers with qualified local and international investors through a discrete, professional process."
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I sell my business in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To sell your business in Saudi Arabia, you need to conduct a professional business valuation, prepare an Information Memorandum, screen qualified buyers, execute a Share Purchase Agreement, and obtain regulatory clearances from the Ministry of Commerce and ZATCA."
      }
    },
    {
      "@type": "Question",
      "name": "What documents are required for business valuation Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Required documents typically include 3 years of audited financial statements, current ZATCA tax clearance certificates, active commercial registration certificates (CR), labor reports, lists of assets, and details of existing corporate debts or long-term lease commitments."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I use a business brokerage KSA service?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Using a local brokerage ensures that your exit process remains confidential, preventing operational disruptions. It also connects you with a vetted pool of qualified local and international buyers who are legally pre-approved to acquire assets in Saudi Arabia."
      }
    },
    {
      "@type": "Question",
      "name": "How does ZATCA impact a business sale in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ZATCA requires a comprehensive tax audit and clearance prior to finalizing the transfer of ownership. Any outstanding tax liabilities, VAT filings, or penalties must be settled by the seller before the Ministry of Commerce approves the share transfer."
      }
    }
  ]
};

export default function SellBusinessPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Sell Your Business","item":"investment-services/sell-your-business"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <TrendingUp size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Exit Strategy</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Sell Your Business <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Maximize your enterprise exit value. We provide expert advisory to help you **sell your business Saudi Arabia**, connecting established owners with regional capital and pre-vetted international buyers.
          </p>
        </div>
      </section>

      {/* Overview and Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="glass-surface p-10 rounded-[40px] border border-white/10">
              <Users className="text-gold mb-6" size={40} />
              <h3 className="font-display font-bold text-2xl mb-4">Qualified Buyers</h3>
              <p className="text-foreground/50 text-sm mb-8">Namrah Trading maintains a network of international investors, family offices, and corporate aggregators actively seeking acquisitions in:</p>
              <div className="space-y-4">
                {[
                  "Fleet & Logistics Companies",
                  "Heavy Machinery Dealerships",
                  "Industrial Service Providers",
                  "Commercial Real Estate Portfolios"
                ].map(s => (
                  <div key={s} className="flex items-center gap-3 text-white font-bold text-sm">
                    <div className="w-2 h-2 bg-gold rounded-full" /> {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Professional <br /><span className="text-gold">Divestment</span></h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              Selling a business in Saudi Arabia requires more than just a buyer; it requires a deep understanding of MISA, ZATCA, and Ministry of Commerce transfer regulations. We handle the complexity so you can focus on the value. If you are looking to acquire assets instead, check out our guide to <Link href="/investment-services/buy-existing-business/" className="text-gold hover:underline">buy a business</Link> or view current <Link href="/investment-services/business-opportunities/" className="text-gold hover:underline">business opportunities</Link>.
            </p>
            <div className="space-y-4">
              {[
                "Strategic valuation based on Saudi market multiples.",
                "Preparation of professional Information Memorandums.",
                "Discrete buyer matching and vetting.",
                "Supervision of the legal transfer process.",
                "Escrow and settlement facilitation."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium text-sm md:text-base">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Prose Content */}
      <section className="py-16 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="prose prose-invert max-w-none">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              How to Prepare to Sell Your Business Saudi Arabia
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Preparing to divest a company in the Kingdom involves restructuring your financial books, cleaning up labor registration files, and auditing potential liabilities. To successfully **sell your business Saudi Arabia**, you must ensure that all commercial files are in full alignment with the Ministry of Commerce. Prospective buyers, particularly foreign investors looking to acquire existing enterprises, will scrutinize compliance records, history of tax filings under ZATCA, and employee statistics to verify regulatory health.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Determining an Accurate Business Valuation Saudi Arabia
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Establishing a defensible and attractive asking price requires a professional **business valuation Saudi Arabia** that reflects local market multipliers. Factors influencing valuation include year-over-year revenue consistency, market share within the GCC, long-term corporate client contracts, and the value of tangible assets such as equipment and property. We provide valuation frameworks that align with current Riyadh M&A trends, helping you avoid underpricing your hard-earned assets or scaring off buyers with unrealistic expectations.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              The Value of a Specialized Business Brokerage KSA Partner
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Running a corporate exit on your own can lead to operational leakage and competitor awareness. Engaging a dedicated **business brokerage KSA** firm ensures your sale process remains confidential. Our advisory team handles initial contact, filters out unqualified inquiries, and manages non-disclosure agreements (NDAs) to protect your brand and operational continuity. This allows you to run your daily operations while we handle target vetting behind the scenes.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Navigating a Sell Company Riyadh Process with Namrah Trading
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              When the time comes to **sell company Riyadh** operations, having an established, heavy-capital partner makes all the difference. Namrah Trading LLC (registered capital SAR 30,000,000, CR 1009119360) operates a major logistics and fleet network from our headquarters at 2829 Al Madinah Al Munawarah Road, Riyadh. We understand the physical and regulatory infrastructure of the Kingdom, enabling us to bridge the gap between business sellers and global corporate buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Process Milestones Table */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-center mb-10">Exit Preparation & Transaction Timeline</h2>
          <div className="overflow-x-auto glass-surface rounded-2xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-gold font-display text-sm tracking-wider uppercase">
                  <th className="p-6">Stage</th>
                  <th className="p-6">Key Deliverables</th>
                  <th className="p-6">Est. Timeline</th>
                  <th className="p-6">Seller Involvement</th>
                </tr>
              </thead>
              <tbody className="text-foreground/80 text-sm">
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">1. Valuation & Pack</td>
                  <td className="p-6">Financial normalization, valuation report, Information Memorandum</td>
                  <td className="p-6">2–4 Weeks</td>
                  <td className="p-6">High (Providing financial details)</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">2. Marketing & Matching</td>
                  <td className="p-6">Blind profiles sent to target networks, NDA collection, vetting</td>
                  <td className="p-6">4–12 Weeks</td>
                  <td className="p-6">Low (Broker handles outreach)</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">3. Due Diligence Support</td>
                  <td className="p-6">Virtual data room setup, Q&A, ZATCA clearance readiness</td>
                  <td className="p-6">4–6 Weeks</td>
                  <td className="p-6">Medium (Answering buyer queries)</td>
                </tr>
                <tr className="hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">4. Legal & Closing</td>
                  <td className="p-6">SPA execution, notary signature, registration updates</td>
                  <td className="p-6">2–3 Weeks</td>
                  <td className="p-6">High (Signing transfer deeds)</td>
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
            <p className="text-foreground/50 mt-2">Answers to common commercial questions from business owners seeking exits.</p>
          </div>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">How do I sell my business in Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                To sell your business in Saudi Arabia, you need to conduct a professional business valuation, prepare an Information Memorandum, screen qualified buyers, execute a Share Purchase Agreement, and obtain regulatory clearances from the Ministry of Commerce and ZATCA.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">What documents are required for business valuation Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Required documents typically include 3 years of audited financial statements, current ZATCA tax clearance certificates, active commercial registration certificates (CR), labor reports, lists of assets, and details of existing corporate debts or long-term lease commitments.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">Why should I use a business brokerage KSA service?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Using a local brokerage ensures that your exit process remains confidential, preventing operational disruptions. It also connects you with a vetted pool of qualified local and international buyers who are legally pre-approved to acquire assets in Saudi Arabia.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">How does ZATCA impact a business sale in Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                ZATCA requires a comprehensive tax audit and clearance prior to finalizing the transfer of ownership. Any outstanding tax liabilities, VAT filings, or penalties must be settled by the seller before the Ministry of Commerce approves the share transfer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-black text-3xl md:text-5xl mb-8 leading-tight">Start Your Exit Journey</h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
            Every conversation is treated with 100% confidentiality. We ensure your business is presented in the most professional light to global capital. Namrah Trading LLC, 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891. VAT 300067332200003.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a href="/contact" className="inline-flex items-center justify-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all">
              Consult on Divestment <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
