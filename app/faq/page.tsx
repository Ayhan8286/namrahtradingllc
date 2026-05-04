import React from "react";
import { Metadata } from "next";
import Script from "next/script";
import { HelpCircle, ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Saudi Fleet & Investment FAQ | Namrah Trading LLC",
  description: "Find answers to common questions about industrial fleet leasing, heavy machinery trading, MISA investment advisory, and Saudi commercial compliance.",
  alternates: {
    canonical: "https://namrahtradingllc.com/faq/",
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
      "name": "FAQ",
      "item": "https://namrahtradingllc.com/faq"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is Namrah Trading a Saudi-licensed company?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Namrah Trading Co. is a fully licensed Saudi Arabian Limited Liability Company headquartered in Riyadh, operating under Commercial Registration (CR) 1009119360. We operate with a registered capital of SAR 30,000,000."
      }
    },
    {
      "@type": "Question",
      "name": "What types of fleet assets do you offer for lease?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We own and maintain a fleet of over 700 units, including passenger cars, SUVs, pickup trucks, heavy trailers, and specialized construction machinery (excavators, loaders, etc.). All assets are GCC-specification and fleet-ready."
      }
    },
    {
      "@type": "Question",
      "name": "Do you offer 'tasattur' or nominee sponsorship services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. We strictly adhere to the Saudi Anti-Concealment Law. We do not provide proxy ownership or nominee sponsorship. We offer legitimate B2B services, including asset leasing and MISA-authorized investment advisory, where the foreign entity operates legally through licensed frameworks."
      }
    }
  ]
};

const FAQS = [
  {
    q: "Is Namrah Trading a Saudi-licensed company?",
    a: "Yes. Namrah Trading Co. is a fully licensed Saudi Arabian Limited Liability Company headquartered in Riyadh, operating under Commercial Registration (CR) 1009119360. We operate with a registered capital of SAR 30,000,000."
  },
  {
    q: "What types of fleet assets do you offer for lease?",
    a: "We own and maintain a fleet of over 700 units, including passenger cars, SUVs, pickup trucks, heavy trailers, and specialized construction machinery (excavators, loaders, etc.). All assets are GCC-specification and fleet-ready."
  },
  {
    q: "Do you offer 'tasattur' or nominee sponsorship services?",
    a: "No. We strictly adhere to the Saudi Anti-Concealment Law. We do not provide proxy ownership or nominee sponsorship. We offer legitimate B2B services, including asset leasing and MISA-authorized investment advisory, where the foreign entity operates legally through licensed frameworks."
  },
  {
    q: "How does the MISA investment advisory service work?",
    a: "Through our MISA (Ministry of Investment) license, we assist foreign companies in establishing their own legal presence in Saudi Arabia. We provide advisory on market entry, setup, and licensing, ensuring our clients own their businesses directly and legally."
  },
  {
    q: "Can I buy heavy machinery directly from Namrah?",
    a: "Yes. In addition to leasing, we are a licensed heavy machinery and vehicle trader. We source assets globally and handle the entire import, customs clearance, and delivery process to your site in the Kingdom."
  },
  {
    q: "Where is your headquarters located?",
    a: "Our registered headquarters is located at 2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, Kingdom of Saudi Arabia."
  }
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <HelpCircle size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Support</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
            Frequently Asked <br />
            <span className="text-gold-gradient">Questions</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Quick answers to common questions about our Saudi operations, licensing, and asset services.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-40">
        <div className="max-w-4xl mx-auto space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-xl text-white mb-4 flex items-center justify-between gap-4">
                {faq.q}
                <ChevronDown size={20} className="text-gold shrink-0" />
              </h3>
              <p className="text-foreground/50 leading-relaxed text-sm md:text-base">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-gold/5 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-black text-2xl mb-6">Still have questions?</h2>
          <p className="text-foreground/50 mb-10">Our executive team in Riyadh is ready to provide detailed answers to your specific requirements.</p>
          <a 
            href="/contact"
            className="inline-block bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Contact Headquarters
          </a>
        </div>
      </section>
    </main>
  );
}
