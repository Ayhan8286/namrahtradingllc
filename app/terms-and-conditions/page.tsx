import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta(
  "terms-and-conditions",
  "Terms & Conditions",
  "Standard commercial terms and conditions for fleet leasing, trading, and investment services."
);

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbSchema items={[{"name":"Terms & Conditions","item":"terms-and-conditions"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-12">Terms & <span className="text-gold">Conditions</span></h1>
          <div className="prose prose-invert prose-gold max-w-none text-foreground/70 space-y-8 leading-relaxed">
            <p className="text-xs uppercase tracking-widest text-gold font-black">Last Updated: January 1, 2024</p>
            
            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">1. Agreement to Terms</h2>
              <p>
                By accessing this website and utilizing the services of Namrah Trading LLC, you agree to be bound by these Terms and Conditions. Our services are provided strictly in compliance with the laws of the Kingdom of Saudi Arabia.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">2. B2B Nature of Services</h2>
              <p>
                Namrah Trading LLC operates primarily in a B2B (Business-to-Business) capacity. All fleet leasing, trading, and investment advisory services are subject to separate formal master service agreements (MSA) and lease contracts which supersede any information on this website.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">3. Anti-Concealment Compliance</h2>
              <p>
                In accordance with the Saudi Anti-Concealment Law, Namrah Trading LLC strictly prohibits the use of its licenses or entities for nominee or proxy ownership. All clients must represent their own legitimate corporate interests. We reserve the right to terminate any relationship immediately if non-compliance or &quot;tasattur&quot; arrangements are suspected.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">4. Fleet Leasing Terms</h2>
              <p>
                Leasing of passenger cars, SUVs, trucks, and machinery is governed by the specific terms of the lease agreement, including maintenance responsibilities, insurance coverage, and Ministry of Transport (MOT) compliance requirements. Asset ownership remains with Namrah Trading LLC or its affiliates throughout the lease term.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">5. Investment Advisory</h2>
              <p>
                Our MISA-authorized investment advisory services provide guidance on Saudi market entry and legal setup. While we provide expert advisory, the final responsibility for legal standing and operational compliance rests with the client entity.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">6. Intellectual Property</h2>
              <p>
                All content on this website, including the Namrah Trading logo, service descriptions, and proprietary data, is the property of Namrah Trading LLC and is protected by Saudi Arabian and international copyright laws.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">7. Limitation of Liability</h2>
              <p>
                Namrah Trading LLC shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services, except where such liability cannot be excluded under Saudi law.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">8. Governing Law</h2>
              <p>
                These terms are governed by and construed in accordance with the laws of the Kingdom of Saudi Arabia. Any disputes shall be subject to the exclusive jurisdiction of the courts of Riyadh.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">9. Contact Information</h2>
              <p>
                Namrah Trading LLC<br />
                2829 Al Madinah Al Munawarah Road, Al Faisaliyah District, Riyadh 12891, KSA<br />
                CR 1009119360
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
