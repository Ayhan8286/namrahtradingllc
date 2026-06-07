import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta(
  "privacy-policy",
  "Privacy Policy",
  "Our commitment to data privacy and protection under the laws of the Kingdom of Saudi Arabia."
);

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbSchema items={[{"name":"Privacy Policy","item":"privacy-policy"}]} />
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-12">Privacy <span className="text-gold">Policy</span></h1>
          <div className="prose prose-invert prose-gold max-w-none text-foreground/70 space-y-8 leading-relaxed">
            <p className="text-xs uppercase tracking-widest text-gold font-black">Effective Date: January 1, 2024</p>
            
            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">1. Introduction</h2>
              <p>
                Namrah Trading LLC (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), a Saudi Arabian limited liability company registered in Riyadh, is committed to protecting the privacy and security of your personal data. This Privacy Policy describes how we collect, use, and share information when you visit our website, use our fleet leasing services, or engage with our investment advisory.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">2. Compliance with Saudi Law</h2>
              <p>
                This policy is designed to comply with the Personal Data Protection Law (PDPL) of the Kingdom of Saudi Arabia. We ensure that all personal data is processed fairly, lawfully, and in a transparent manner.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">3. Information We Collect</h2>
              <p>
                We collect information necessary for B2B commercial operations, including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Corporate contact details (names, emails, phone numbers).</li>
                <li>Commercial Registration (CR) and tax information of client entities.</li>
                <li>Fleet usage data for leased assets.</li>
                <li>Technical data such as IP addresses and browser information via cookies.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">4. Use of Information</h2>
              <p>
                We use collected information to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Execute and manage fleet lease agreements.</li>
                <li>Provide MISA-authorized investment advisory services.</li>
                <li>Verify entity standing in compliance with the Anti-Concealment Law.</li>
                <li>Improve our website performance and user experience.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">5. Data Sharing</h2>
              <p>
                We do not sell your personal data. Information may be shared with Saudi government authorities (e.g., Ministry of Transport, Ministry of Commerce) as required by law, or with trusted service providers strictly for the purpose of operational fulfillment.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">6. Security</h2>
              <p>
                We implement robust technical and organizational measures to protect your data against unauthorized access, loss, or alteration. All corporate documents are stored in secure, encrypted environments.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">7. Your Rights</h2>
              <p>
                Under the PDPL, you have the right to access, correct, or request the deletion of your personal data. To exercise these rights, please contact our data protection officer at Riyadh headquarters.
              </p>
            </section>

            <section>
              <h2 className="text-white font-display font-bold text-2xl mb-4">8. Contact</h2>
              <p>
                Questions regarding this policy should be directed to: <br />
                <span className="text-white font-bold">Privacy Office, Namrah Trading LLC</span><br />
                2829 Al Madinah Al Munawarah Road, Riyadh 12891, KSA<br />
                Email: privacy@namrahtrading.com
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
