import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { Briefcase, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, TrendingUp, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "investment-services/buy-existing-business",
  "Buy an Existing Business | Saudi Arabia M&A",
  "Acquisition and M&A advisory for foreign and local investors looking to buy operational businesses in Saudi Arabia. Professional brokerage and due diligence."
);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you buy a business in Saudi Arabia as a foreign investor?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To buy a business in Saudi Arabia, foreign investors must secure a MISA investment license. Once the license is acquired, they can proceed with financial and legal due diligence, execute a share purchase agreement (SPA), and update the company's Commercial Registration (CR) through the Ministry of Commerce."
      }
    },
    {
      "@type": "Question",
      "name": "What is involved in business due diligence Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Due diligence involves verifying the target company's financial records, ZATCA tax filings, GOSI contributions, and Ministry of Human Resources compliance (Saudization rates), as well as auditing active commercial contracts, physical assets, and existing liabilities."
      }
    },
    {
      "@type": "Question",
      "name": "Can foreign investors acquire an existing company KSA without a local partner?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, under modern MISA regulations, foreign investors can acquire up to 100% of an existing company in KSA within permitted sectors, such as trading, services, manufacturing, and logistics, without needing a local Saudi partner."
      }
    },
    {
      "@type": "Question",
      "name": "How long does the business acquisition process in Riyadh take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The entire process, from target identification and due diligence to government share transfer approval and final commercial registration update, typically takes between 2 to 4 months, depending on the complexity and regulatory approvals required."
      }
    }
  ]
};

export default function BuyBusinessPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{"name":"Investment Services","item":"investment-services"},{"name":"Buy Existing Business","item":"investment-services/buy-existing-business"}]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <Briefcase size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">M&A Advisory</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Buy a Business <br />
            <span className="text-gold-gradient">in Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Acquire operational excellence and scale rapidly. We help international and local investors navigate the process to **buy a business in Saudi Arabia**, ensuring complete regulatory alignment and strategic market entry.
          </p>
        </div>
      </section>

      {/* Overview and H2s */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">Strategic <span className="text-gold">Acquisitions</span></h2>
            <p className="text-foreground/60 text-base md:text-lg leading-relaxed mb-8">
              Entering the Saudi market through acquisition is often the fastest route to scale. Namrah Trading identifies businesses with strong local fundamentals, verified licenses, and active client bases. If you are looking to divest or transfer a current asset, you can also explore how to <Link href="/investment-services/sell-your-business/" className="text-gold hover:underline">sell your business</Link> with us.
            </p>
            <div className="space-y-4">
              {[
                "Target identification and discrete outreach.",
                "Financial and legal due diligence facilitation.",
                "Valuation and price negotiation advisory.",
                "Title and license transfer management.",
                "MISA and Ministry of Commerce alignment."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium text-sm md:text-base">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-surface p-10 rounded-[40px] border border-white/10">
            <TrendingUp className="text-gold mb-6" size={40} />
            <h3 className="font-display font-bold text-2xl mb-4">Active Mandates</h3>
            <p className="text-foreground/50 text-sm mb-8">We currently hold active mandates for buyers looking for enterprises in the following sectors:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["Logistics & Transport", "Construction & Site Services", "Industrial Manufacturing", "Hospitality & Retail"].map(s => (
                <div key={s} className="bg-white/5 p-4 rounded-xl text-xs font-bold uppercase tracking-widest border border-white/5">{s}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="prose prose-invert max-w-none">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Why Choose to Buy a Business in Saudi Arabia?
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Starting a greenfield project in a foreign country can be complex and time-consuming. When you choose to **buy a business in Saudi Arabia**, you bypass the initial startup phase and immediately gain access to cash flow, physical locations, skilled personnel, and established customer relationships. This is particularly advantageous in high-barrier-to-entry sectors like manufacturing and logistics, where local relationships and regulatory compliance are critical to success.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              How to Safely Acquire an Existing Company KSA
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              To **acquire existing company KSA**, foreign entities must comply with Ministry of Investment (MISA) and Ministry of Commerce regulations. If the buyer is an international company, they must first secure or update a <Link href="/investment-services/foreign-investor-services/" className="text-gold hover:underline">MISA investment license</Link> that permits acquisitions in their target industry. The legal transfer process requires executing a Share Purchase Agreement (SPA) before a notary public, modifying the commercial registry, and updating ZATCA records. Having a local advisor helps ensure these legal transitions are executed without interrupting daily operations.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Conducting Rigorous Business Due Diligence Saudi Arabia
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Before committing capital, carrying out thorough **business due diligence Saudi Arabia** is essential to isolate risks. This involves auditing the target&apos;s commercial history, assessing their tax compliance under ZATCA, checking labor files (including GOSI records and Saudization quotients), and analyzing long-term supply contracts. Our due diligence advisors analyze the target company&apos;s financial health, legal stability, and regulatory history to ensure you are acquiring a clean, legally sound asset with no hidden liabilities.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Navigating a Business Acquisition Riyadh with Namrah Trading
            </h2>
            <p className="text-foreground/70 text-sm md:text-base leading-relaxed mb-6">
              Executing a successful **business acquisition Riyadh** requires a local partner with substantial operational weight. Namrah Trading LLC, a registered company with SAR 30,000,000 in capital and offices at 2829 Al Madinah Al Munawarah Road, Riyadh, brings years of real market experience. In addition to commercial M&A advisory, we offer operational support, corporate fleet services, and facilities alignment to help integrated businesses scale instantly after the acquisition.
            </p>
          </div>
        </div>
      </section>

      {/* Acquisition Framework Table */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-center mb-10">Acquisition Advisory Phases</h2>
          <div className="overflow-x-auto glass-surface rounded-2xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-gold font-display text-sm tracking-wider uppercase">
                  <th className="p-6">Phase</th>
                  <th className="p-6">Key Focus Areas</th>
                  <th className="p-6">Expected Duration</th>
                  <th className="p-6">Regulatory Alignments</th>
                </tr>
              </thead>
              <tbody className="text-foreground/80 text-sm">
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">1. Target Scouting</td>
                  <td className="p-6">Market mapping, sector alignment, discrete seller contact</td>
                  <td className="p-6">3–6 Weeks</td>
                  <td className="p-6">N/A (Strict Confidentiality)</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">2. Due Diligence</td>
                  <td className="p-6">ZATCA audits, labor compliance checks, legal review</td>
                  <td className="p-6">4–8 Weeks</td>
                  <td className="p-6">ZATCA, GOSI, MHRSD</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">3. Transaction & Legal</td>
                  <td className="p-6">SPA drafting, escrow setup, valuation finalization</td>
                  <td className="p-6">2–4 Weeks</td>
                  <td className="p-6">Ministry of Justice Notary</td>
                </tr>
                <tr className="hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">4. Share Transfer</td>
                  <td className="p-6">Commercial registry updates, MISA license updates</td>
                  <td className="p-6">2–3 Weeks</td>
                  <td className="p-6">Ministry of Commerce, MISA</td>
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
            <p className="text-foreground/50 mt-2">Essential information on buying operational businesses in the Kingdom.</p>
          </div>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">How do you buy a business in Saudi Arabia as a foreign investor?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                To buy a business in Saudi Arabia, foreign investors must secure a MISA investment license. Once the license is acquired, they can proceed with financial and legal due diligence, execute a share purchase agreement (SPA), and update the company&apos;s Commercial Registration (CR) through the Ministry of Commerce.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">What is involved in business due diligence Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Due diligence involves verifying the target company&apos;s financial records, ZATCA tax filings, GOSI contributions, and Ministry of Human Resources compliance (Saudization rates), as well as auditing active commercial contracts, physical assets, and existing liabilities.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">Can foreign investors acquire an existing company KSA without a local partner?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Yes, under modern MISA regulations, foreign investors can acquire up to 100% of an existing company in KSA within permitted sectors, such as trading, services, manufacturing, and logistics, without needing a local Saudi partner.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">How long does the business acquisition process in Riyadh take?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                The entire process, from target identification and due diligence to government share transfer approval and final commercial registration update, typically takes between 2 to 4 months, depending on the complexity and regulatory approvals required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center border-t border-white/5">
        <div className="max-w-4xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-black text-3xl md:text-5xl mb-8 leading-tight">Start Your <br /><span className="text-gold">Acquisition Discussion</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
            All M&A discussions are handled with strict executive confidentiality. We protect both buyer and seller interests throughout the facilitation process. Registered office: Namrah Trading LLC, 2829 Al Madinah Al Munawarah Road, Riyadh 12891. CR 1009119360.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a href="/contact" className="inline-flex items-center justify-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all">
              Request M&A Advisory <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
