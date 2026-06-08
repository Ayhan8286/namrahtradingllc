import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { PartyPopper, ShieldCheck, CheckCircle2, ArrowRight, UserCheck, HelpCircle } from "lucide-react";

export const metadata: Metadata = pageMeta(
  "industries/events-and-hospitality",
  "Event Fleet Rental Saudi Arabia | Namrah Trading",
  "Premium event fleet rental in Saudi Arabia. Executive hospitality transport leasing in Riyadh and event logistics vehicles in KSA. Licensed SAR 30M capital provider."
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
      "name": "Events & Hospitality",
      "item": "https://namrahtradingllc.com/industries/events-and-hospitality"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the minimum lease term for hospitality transport leasing in Riyadh?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We offer flexible terms customized to the event schedule. We provide seasonal event fleet leasing starting from 1 month to handle winter festivals, and standard 12-to-60 month long-term leasing for hospitality brands."
      }
    },
    {
      "@type": "Question",
      "name": "Are your event logistics vehicles in KSA licensed for commercial highway transit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Every cargo van, utility truck, and passenger shuttle in our fleet holds valid TGA operating cards and is fully registered to operate on all municipal and regional roads within Saudi Arabia."
      }
    },
    {
      "@type": "Question",
      "name": "How does Namrah Trading support time-critical event schedules?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We provide pre-event site audits, supply on-site standby technicians from Gulf Namrah, and retain reserve vehicles at nearby hubs to guarantee immediate swaps in case of technical issues."
      }
    },
    {
      "@type": "Question",
      "name": "Can we lease high-end luxury VIP vehicles for special state guests?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Our premium inventory includes executive luxury sedans and VIP shuttle vans, equipped with high-specification interiors and full GCC climate packages."
      }
    }
  ]
};

export default function EventsIndustryPage() {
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

      <BreadcrumbSchema items={[{"name":"Industries","item":"industries"},{"name":"Events & Hospitality","item":"industries/events-and-hospitality"}]} />
      
      {/* Hero Section */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] -z-10 rounded-full translate-y-[-50%]" />
        <div className="max-w-4xl mx-auto">
          <PartyPopper size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Entertainment & Tourism Fleet Partner</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-8 leading-tight">
            Event Fleet Rental <br />
            <span className="text-gold-gradient">Saudi Arabia</span>
          </h1>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Saudi Arabia’s transformation into a premier global destination for tourism, entertainment, and sports has generated an unprecedented demand for high-end transportation. Namrah Trading provides premium **event fleet rental Saudi Arabia** services, supplying VIP shuttle fleets, executive cars, and support transport for seasonal events like Riyadh Season and international summits. Sitting on a registered capital of SAR 30 million, registered under CR 1009119360, and offering an active fleet of over 700 units, we supply pristine, GCC-specification vehicles. We ensure that event organizers and hospitality brands receive flawless delivery, fully licensed drivers, and comprehensive commercial support.
          </p>
        </div>
      </section>

      {/* Main Grid Content - H2 Questions */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Hospitality Transport Leasing Riyadh: Premium VIP Fleet Solutions
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Riyadh’s five-star hospitality providers, corporate hosts, and diplomatic missions require luxury fleets that match international hospitality standards. Pristine vehicle conditions, high-end comfort, and full legal licensing are absolute pre-requisites.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed mb-8">
              With our specialized <Link href="/fleet-and-equipment/passenger-cars/" className="text-gold hover:underline">corporate car leasing</Link> framework, hotel operators and event coordinators can secure executive sedans (such as Mercedes-Benz and BMW) on flexible terms, keeping guest transportation reliable and elegant.
            </p>

            <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
              Event Logistics Vehicles KSA: Sourcing Backstage Support Fleet
            </h2>
            <p className="text-foreground/60 text-base leading-relaxed mb-6">
              Beyond guest transportation, large-scale events require backstage logistics fleets. Sourcing cargo vans, site supervision pickups, and mid-mile trucks is vital to transport stage setups, lighting equipment, and crew.
            </p>
            <p className="text-foreground/60 text-base leading-relaxed mb-8">
              Organizers can utilize our <Link href="/fleet-and-equipment/rental/" className="text-gold hover:underline">commercial vehicle rental</Link> program to scale up utility trucks and transport vans during high-activity set-up and tear-down windows.
            </p>
          </div>

          <div className="relative h-[500px] rounded-[40px] overflow-hidden glass-surface border border-white/10 shadow-2xl z-0">
            <Image 
              src="/assets/localized/events-hospitality-hero.jpg"
              alt="Event Fleet Rental Saudi Arabia" 
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10">
              <p className="text-white font-display font-black text-2xl uppercase tracking-tighter">VIP Presence</p>
              <p className="text-gold text-xs font-semibold uppercase tracking-wider">Flawless Guest Experiences</p>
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
                SUV Fleet Leasing for VIP Desert Excursions and Diplomatic Escorts
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Saudi tourism projects frequently take guests into desert terrains and high-altitude locations. Standard passenger cars cannot access these routes, and luxury sedans are not suitable for rocky ground.
              </p>
              <p className="text-foreground/60 text-base leading-relaxed">
                To solve this, we provide dedicated <Link href="/fleet-and-equipment/suvs-and-4x4/" className="text-gold hover:underline">SUV fleet leasing</Link> structures, deploying rugged, high-clearance 4x4 vehicles like Toyota Land Cruisers to ensure guests travel comfortably across any terrain.
              </p>
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-6 leading-tight">
                Corporate Strength & Professional Standards
              </h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Namrah Trading is headquartered at 2829 Al Madinah Al Munawarah Road, Riyadh. As a fully registered LLC backed by SAR 30,000,000 paid-up capital, we provide institutional security to global event partners.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">TGA Operating Licenses for all commercial units</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Gulf Namrah manages specialized fleet detailing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                  <span className="text-foreground/85 text-sm font-semibold">Strict adherence to ZATCA tax laws and invoicing rules</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Comparison Table */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-8 text-center">
            Event & Hospitality Fleet <span className="text-gold">Specifications</span>
          </h2>
          <div className="overflow-x-auto glass-surface rounded-3xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-gold/10 text-white font-display text-sm md:text-base">
                  <th className="p-6">Vehicle Class</th>
                  <th className="p-6">Technical specifications</th>
                  <th className="p-6">Ideal Service</th>
                  <th className="p-6">Compliance Level</th>
                </tr>
              </thead>
              <tbody className="text-foreground/70 text-sm divide-y divide-white/5">
                <tr>
                  <td className="p-6 font-semibold text-white">VIP Executive Sedans</td>
                  <td className="p-6">Mercedes-Benz S-Class / BMW 7 Series</td>
                  <td className="p-6">Ministerial and celebrity transit</td>
                  <td className="p-6">Pristine Condition, GCC Luxury Spec</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Premium SUVs</td>
                  <td className="p-6">Toyota Land Cruiser / Nissan Patrol</td>
                  <td className="p-6">VIP desert excursions and site visits</td>
                  <td className="p-6">High-clearance 4WD, full passenger cover</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">VIP Passenger Shuttles</td>
                  <td className="p-6">Mercedes V-Class / Luxury Hiace</td>
                  <td className="p-6">Group delegate transfers and hotel shuttles</td>
                  <td className="p-6">TGA Operating Card, speed-limiter active</td>
                </tr>
                <tr>
                  <td className="p-6 font-semibold text-white">Backstage Utility Pickups</td>
                  <td className="p-6">Toyota Hilux / Isuzu D-Max</td>
                  <td className="p-6">Sound, light, and stage equipment transport</td>
                  <td className="p-6">Registered Commercial Pickup, TGA compliant</td>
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
            <HelpCircle className="text-gold" size={32} /> Events Fleet FAQ
          </h2>
          <div className="space-y-6">
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                What is the minimum lease term for hospitality transport leasing in Riyadh?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                We offer flexible terms customized to the event schedule. We provide seasonal event fleet leasing starting from 1 month to handle winter festivals, and standard 12-to-60 month long-term leasing for hospitality brands.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Are your event logistics vehicles in KSA licensed for commercial highway transit?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes. Every cargo van, utility truck, and passenger shuttle in our fleet holds valid TGA operating cards and is fully registered to operate on all municipal and regional roads within Saudi Arabia.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                How does Namrah Trading support time-critical event schedules?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                We provide pre-event site audits, supply on-site standby technicians from Gulf Namrah, and retain reserve vehicles at nearby hubs to guarantee immediate swaps in case of technical issues.
              </p>
            </div>
            <div className="glass-surface p-8 rounded-2xl border border-white/5 hover:border-gold/20 transition-all">
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Does your government fleet leasing include executive transport options?
              </h3>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base">
                Yes. Our premium inventory includes executive luxury sedans and VIP shuttle vans, equipped with high-specification interiors and full GCC climate packages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass-surface p-12 md:p-20 rounded-[40px] text-center border border-white/10">
          <UserCheck className="text-gold mx-auto mb-8 animate-pulse" size={48} />
          <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-8 leading-tight">Elevate Your <br /><span className="text-gold">Guest Experience</span></h2>
          <p className="text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discuss your seasonal event or long-term hospitality fleet requirements with our Riyadh-based team.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold text-background px-10 py-5 rounded-xl font-display font-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
          >
            Request VIP Fleet Quote <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
