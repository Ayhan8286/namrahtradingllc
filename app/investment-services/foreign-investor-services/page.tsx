import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";
import { Globe, ShieldCheck, CheckCircle2, MessageCircle, ArrowRight, Landmark, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Foreign Investor Services in Saudi Arabia | MISA Advisory",
  description: "MISA-licensed foreign investment advisory for businesses entering Saudi Arabia. Full setup support, licensed entity establishment, and ongoing operational services. Confidential consultation available.",
  alternates: {
    canonical: "https://namrahtradingllc.com/investment-services/foreign-investor-services/",
  },
};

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
      "name": "Investment Services",
      "item": "https://namrahtradingllc.com/investment-services"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Foreign Investor Services",
      "item": "https://namrahtradingllc.com/investment-services/foreign-investor-services"
    }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Foreign Investor Services (MISA)",
  "provider": {
    "@type": "Organization",
    "name": "Namrah Trading LLC"
  },
  "areaServed": {
    "@type": "Country",
    "name": "Saudi Arabia"
  },
  "description": "MISA-licensed foreign investment advisory for businesses entering Saudi Arabia. Full setup support, licensed entity establishment, and ongoing operational services."
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the process for acquiring a MISA investment license in Saudi Arabia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Acquiring a MISA investment license involves submitting parent company documents, commercial registrations, and audited financial statements to the Ministry of Investment of Saudi Arabia. Once approved, the company can proceed with commercial registration (CR), national address setup, and ZATCA tax registrations."
      }
    },
    {
      "@type": "Question",
      "name": "Can foreign companies obtain 100% foreign ownership in KSA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, under current regulations, foreign investors can secure 100% ownership in sectors such as services, retail, wholesale, manufacturing, and engineering by obtaining the appropriate MISA license, without the requirement of a local Saudi partner."
      }
    },
    {
      "@type": "Question",
      "name": "How long does the foreign company registration Riyadh process take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The initial MISA license can be processed in 3 to 10 business days. Completing the entire setup, including Commercial Registration, Chamber of Commerce membership, national address registration, and local corporate banking integration, typically takes 4 to 6 weeks."
      }
    },
    {
      "@type": "Question",
      "name": "Why is it important to move away from nominee (tasattur) arrangements?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nominee arrangements are illegal under the Saudi Anti-Concealment Law and carry heavy financial and legal penalties. Transitioning to a legal, fully registered MISA entity provides full operational control, legal safety, and the ability to scale and exit legally."
      }
    }
  ]
};

const MISA_STEPS = [
  { title: "MISA License Acquisition", desc: "We guide you through the Ministry of Investment portal to secure your operational license.", icon: Landmark },
  { title: "Entity Structuring", desc: "Professional advice on LLC, Branch, or Joint Venture setups tailored to your sector.", icon: ShieldCheck },
  { title: "National Address & CR", desc: "Facilitating physical office requirements and Commercial Registration in Riyadh.", icon: Globe },
  { title: "Post-Setup Compliance", desc: "Ongoing advisory for ZATCA, GOSI, and Ministry of Human Resources registration.", icon: CheckCircle2 },
];

export default function ForeignInvestorPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Core Silo: Investment</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            MISA Investment License <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Establish a legal, compliant corporate presence and secure a **MISA investment license Saudi Arabia**. We offer comprehensive strategic support to transition international enterprises from nominee structures to fully registered entities enjoying 100% foreign ownership in the Kingdom.
          </p>
        </div>
      </section>

      {/* Advisory Steps */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MISA_STEPS.map((s) => (
            <div key={s.title} className="glass-surface p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all">
              <s.icon className="text-gold mb-6" size={32} />
              <h3 className="font-display font-bold text-xl mb-3">{s.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Content Section: Detailed H2s answering real buyer questions */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="prose prose-invert max-w-none">
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-6">
              How does a MISA Investment License Saudi Arabia enable 100% foreign ownership KSA?
            </h2>
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
              Saudi Arabia’s Vision 2030 has fundamentally restructured the regulatory environment, actively encouraging international capital. Historically, many foreign operators relied on nominee (&quot;tasattur&quot;) agreements, which carried high regulatory risks and limited corporate growth. Today, obtaining a **MISA investment license Saudi Arabia** grants international companies the legal right to **100% foreign ownership KSA** across most commercial sectors, including services, trading, and industrial manufacturing. Under this framework, your business receives full legal protection, enabling you to open local bank accounts, bid on lucrative government contracts, and lease corporate facilities in the company&apos;s own name. Operating under a fully transparent structure eliminates compliance risks under the Saudi Anti-Concealment Law, ensuring your capital and intellectual property remain fully secure.
            </p>

            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-6">
              What are the steps for foreign company registration Riyadh?
            </h2>
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
              The process of **foreign company registration Riyadh** is highly structured and requires close coordination between multiple government bodies, including the Ministry of Investment (MISA), the Ministry of Commerce, and ZATCA (Zakat, Tax and Customs Authority). First, a comprehensive application including your parent company&apos;s audited financial statements, board resolutions, and commercial registration must be submitted to MISA. Once the MISA investment license is issued, the company must register its Articles of Association, obtain a Commercial Registration (CR) number, register a physical national address, and open a corporate file with the Ministry of Human Resources. Our consultants manage each stage, minimizing administrative friction and ensuring compliance with local laws.
            </p>
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
              Having a physical presence is a critical requirement. Through our <Link href="/investment-services/commercial-real-estate/" className="text-gold hover:underline">commercial real estate</Link> advisory, we assist newly registered corporate entities in securing compliant office spaces, warehouses, and logistics yards in Riyadh&apos;s prime zones, matching all Ministry requirements.
            </p>

            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-6">
              Why choose Namrah Trading as your MISA license consultant?
            </h2>
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
              Navigating Saudi business regulations requires a partner with deep local roots and significant operational weight. Namrah Trading is not just a consulting agency; we are a fully licensed LLC with SAR 30,000,000 capital, our own registered office at 2829 Al Madinah Al Munawarah Road, Riyadh, and a massive logistics infrastructure featuring a 700+ fleet. As an established local leader, we act as your trusted **MISA license consultant**, providing real-world operational insights. We don&apos;t just advise on paperwork; we offer integrated logistics support, corporate fleet leasing, and strategic commercial advisory to help your new entity scale rapidly from day one. In addition, we connect foreign companies to verified local <Link href="/investment-services/business-opportunities/" className="text-gold hover:underline">investment opportunities</Link> to accelerate growth.
            </p>

            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mb-6">
              Navigating KSA Compliance, ZATCA, and Labor Regulations
            </h2>
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
              Post-incorporation compliance is where many new entrants face challenges. A newly registered foreign entity must align with the Saudization guidelines set by the Ministry of Human Resources (Nitaqat program) to maintain access to corporate visas. Additionally, registering with ZATCA for corporate tax and VAT compliance is mandatory (Namrah Trading LLC is fully registered under VAT 300067332200003). Maintaining clean accounting records and complying with the Wage Protection System (WPS) ensures that your business operates without regulatory penalties, maintaining its active status on the Commercial Registry (CR 1009119360).
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-center mb-10">MISA License Types & Requirements</h2>
          <div className="overflow-x-auto glass-surface rounded-2xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-gold font-display text-sm tracking-wider uppercase">
                  <th className="p-6">License Category</th>
                  <th className="p-6">Foreign Ownership</th>
                  <th className="p-6">Min. Capital Req.</th>
                  <th className="p-6">Primary Sectors</th>
                </tr>
              </thead>
              <tbody className="text-foreground/80 text-sm">
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Services License</td>
                  <td className="p-6">100% Ownership</td>
                  <td className="p-6">SAR 500,000</td>
                  <td className="p-6">IT, Consulting, Engineering, Logistics</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Trading (Retail/Wholesale)</td>
                  <td className="p-6">100% or Joint Venture</td>
                  <td className="p-6">SAR 30,000,000 (100% owned)</td>
                  <td className="p-6">Consumer Goods, Heavy Machinery, Fleet</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Industrial License</td>
                  <td className="p-6">100% Ownership</td>
                  <td className="p-6">SAR 1,000,000</td>
                  <td className="p-6">Manufacturing, Chemicals, Equipment Production</td>
                </tr>
                <tr className="hover:bg-white/5 transition-all">
                  <td className="p-6 font-bold text-white">Real Estate License</td>
                  <td className="p-6">Joint Venture / Regulated</td>
                  <td className="p-6">SAR 30,000,000</td>
                  <td className="p-6">Development, Commercial Property Projects</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The Anti-Tasattur Mission (Retained Original Section styled nicely) */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">
              Legal <br />
              <span className="text-gold-gradient">Empowerment</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              The Saudi Anti-Concealment Law is strict. Many foreign operators currently work under illegal nominee structures. Namrah Trading specializes in the &quot;Correction Status&quot;—helping you become the legal, registered owner of your Saudi operation.
            </p>
            <div className="space-y-4">
              {[
                "Authorized by the Ministry of Investment (MISA).",
                "Full protection of your capital and intellectual property.",
                "Direct eligibility for government tenders and giga-projects.",
                "Ability to open local corporate bank accounts in your name.",
                "Sponsorship-free operational autonomy."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/70 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl">
            <Image 
              src="/assets/localized/foreign-investor-services-hero.jpg" 
              alt="Corporate Riyadh" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover grayscale opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
              <p className="font-display font-black text-3xl text-white leading-tight">
                Your License. <br />
                <span className="text-gold">Your Ownership.</span> <br />
                Your Success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 border-t border-white/5 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <HelpCircle size={40} className="text-gold mx-auto mb-4" />
            <h2 className="font-display font-extrabold text-3xl md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-foreground/50 mt-2">Answers to key operational and licensing questions for Saudi investments.</p>
          </div>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">What is the process for acquiring a MISA investment license in Saudi Arabia?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Acquiring a MISA investment license involves submitting parent company documents, commercial registrations, and audited financial statements to the Ministry of Investment of Saudi Arabia. Once approved, the company can proceed with commercial registration (CR), national address setup, and ZATCA tax registrations.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">Can foreign companies obtain 100% foreign ownership in KSA?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Yes, under current regulations, foreign investors can secure 100% ownership in sectors such as services, retail, wholesale, manufacturing, and engineering by obtaining the appropriate MISA license, without the requirement of a local Saudi partner.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">How long does the foreign company registration Riyadh process take?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                The initial MISA license can be processed in 3 to 10 business days. Completing the entire setup, including Commercial Registration, Chamber of Commerce membership, national address registration, and local corporate banking integration, typically takes 4 to 6 weeks.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5">
              <h3 className="font-display font-bold text-lg text-white mb-3">Why is it important to move away from nominee (tasattur) arrangements?</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                Nominee arrangements are illegal under the Saudi Anti-Concealment Law and carry heavy financial and legal penalties. Transitioning to a legal, fully registered MISA entity provides full operational control, legal safety, and the ability to scale and exit legally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10 relative overflow-hidden">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Secure Your <br /><span className="text-gold">Saudi Future</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
            Don&apos;t risk your investment with nominee arrangements. Schedule a confidential consultation with our MISA-authorized advisory team in Riyadh. Namrah Trading LLC, registered office at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Request Advisory Call <ArrowRight size={18} />
            </a>
            <a 
              href="https://wa.me/966503022438"
              className="inline-flex items-center justify-center gap-3 glass-surface border border-white/10 text-white px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              WhatsApp MISA Team
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
