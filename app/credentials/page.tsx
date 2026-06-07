import React from "react";
import { Metadata } from "next";
import NextImage from "next/image";
import { ShieldCheck, FileText, Download, Building2, Landmark, CheckCircle2 } from "lucide-react";
import { NAMRAH_TRADING, GULF_NAMRAH_TRANSPORT, REGISTERED_ADDRESS } from "@/lib/constants";
import { pageMeta } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";

export const metadata: Metadata = pageMeta(
  "credentials",
  "Verified Saudi Credentials",
  "View the official licenses and verified corporate credentials of Namrah Trading LLC and Gulf Namrah Transport Co. SAR 30M capital, fully compliant Saudi entity."
);

export default function CredentialsPage() {
  const credentials = [
    {
      title: "Namrah Trading Company",
      details: [
        { label: "Commercial Registration", value: NAMRAH_TRADING.crNumber },
        { label: "Unified Number", value: NAMRAH_TRADING.unifiedNationalNumber },
        { label: "VAT Registration", value: NAMRAH_TRADING.vatNumber },
        { label: "Registered Capital", value: NAMRAH_TRADING.registeredCapital },
      ],
      icon: Building2,
    },
    {
      title: "Gulf Namrah Transport Co.",
      details: [
        { label: "Unified Number", value: GULF_NAMRAH_TRANSPORT.unifiedNationalNumber },
        { label: "Entity Type", value: "Limited Liability Company" },
        { label: "Status", value: "Fully Operational" },
        { label: "Jurisdiction", value: "Kingdom of Saudi Arabia" },
      ],
      icon: Landmark,
    },
  ];

  const licenses = [
    { name: "CR (Commercial Registration)", authority: "Ministry of Commerce", id: NAMRAH_TRADING.crNumber },
    { name: "MISA License", authority: "Ministry of Investment", status: "Active" },
    { name: "REGA License", authority: "Real Estate General Authority", status: "Active" },
    { name: "Transport License", authority: "Ministry of Transport", status: "Verified" },
  ];

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema items={[{ name: "Credentials", item: "credentials" }]} />

      {/* Header */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <ShieldCheck size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-bold text-gold tracking-[0.25em] text-[10px] md:text-xs uppercase mb-4">Verification</p>
          <h1 className="font-display font-black text-3xl md:text-5xl lg:text-6xl leading-[1.1] mb-8 uppercase tracking-tight md:tracking-tighter">
            Verified <br />
            <span className="text-gold-gradient">Saudi Credentials</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            In compliance with the Saudi Anti-Concealment Law, we maintain full transparency of our corporate structure, licensing, and registered capital.
          </p>
        </div>
      </section>

      {/* QR Code Section */}
      <section className="px-6 mb-20 md:mb-40">
        <div className="max-w-4xl mx-auto glass-surface rounded-none p-8 md:p-16 border border-white/10 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
          <div className="relative w-48 h-48 md:w-64 md:h-64 bg-white p-4 rounded-none shrink-0 shadow-2xl">
            <NextImage 
              src="/assets/mc-verification-qr.png" 
              alt={`Ministry of Commerce Verification QR Code for Namrah Trading - CR ${NAMRAH_TRADING.crNumber}`} 
              fill
              className="object-contain p-4"
            />
          </div>
          <div>
            <h2 className="font-display font-black text-2xl md:text-3xl mb-4 uppercase tracking-tight leading-[1.1]">Ministry of Commerce <br /><span className="text-gold-gradient">Live Verification</span></h2>
            <p className="text-foreground/60 text-sm md:text-base leading-relaxed mb-8">
              Scan the official QR code to verify the current status of Namrah Trading Co. directly with the Saudi Ministry of Commerce. This QR confirms our active standing, registered address, and official leadership.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <span className="px-4 py-2 rounded-none bg-gold/10 text-gold text-xs font-bold uppercase tracking-widest">Active Standing</span>
              <span className="px-4 py-2 rounded-none bg-gold/10 text-gold text-xs font-bold uppercase tracking-widest">Verified Address</span>
            </div>
          </div>
        </div>
      </section>

      {/* Entities Grid */}
      <section className="px-6 mb-20 md:mb-40">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {credentials.map((entity) => (
              <div key={entity.title} className="glass-surface p-8 md:p-12 rounded-none border border-gold/15 relative overflow-hidden group">
                <entity.icon className="text-gold mb-8 opacity-20 group-hover:opacity-100 transition-opacity" size={40} />
                <h3 className="font-display font-black text-2xl md:text-3xl mb-10">{entity.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {entity.details.map((detail) => (
                    <div key={detail.label} className="border-l border-gold/30 pl-4 py-1">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/40 font-bold mb-1">{detail.label}</p>
                      <p className="font-display font-bold text-lg text-white">{detail.value}</p>
                    </div>
                  ))}
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl -z-10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licenses List */}
      <section className="px-6 mb-20 md:mb-40">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-black text-3xl mb-12 text-center md:text-left">Statutory <span className="text-gold">Licenses</span></h2>
          <div className="space-y-4">
            {licenses.map((license) => (
              <div key={license.name} className="flex flex-col md:flex-row md:items-center justify-between p-6 md:p-8 rounded-none glass-surface border border-gold/10 hover:border-gold/30 transition-all">
                <div>
                  <h4 className="font-display font-bold text-xl text-white mb-1">{license.name}</h4>
                  <p className="text-xs text-foreground/40 font-bold uppercase tracking-widest">{license.authority}</p>
                </div>
                <div className="mt-4 md:mt-0 flex items-center gap-4">
                  {license.id && <span className="text-sm font-mono text-gold/60">{license.id}</span>}
                  <div className="flex items-center gap-2 text-gold">
                    <CheckCircle2 size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Access */}
      <section className="px-6">
        <div className="max-w-4xl mx-auto text-center border-t border-white/5 pt-20">
          <FileText size={32} className="text-gold mx-auto mb-6" />
          <h2 className="font-display font-black text-2xl md:text-3xl mb-6">Document Transparency</h2>
          <p className="text-foreground/50 text-sm md:text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            Our full legal documentation package including CR copies, IBAN letters, and VAT certificates is available for review by qualified corporate partners and government agencies.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button className="flex items-center justify-center gap-3 btn-premium-outline px-8 py-4 rounded-none font-bold text-sm border border-gold/25">
              <Download size={18} /> Request Legal Pack
            </button>
            <a 
              href="https://wa.me/966503022438" 
              className="flex items-center justify-center gap-3 btn-premium-solid px-8 py-4 rounded-none font-bold text-sm"
            >
              Verify via WhatsApp
            </a>
          </div>
          <p className="text-[10px] text-foreground/30 mt-10 uppercase tracking-widest">Authorized Access Only • Riyadh Registered Headquarters</p>
        </div>
      </section>
    </main>
  );
}
