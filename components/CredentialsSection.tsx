"use client";

import React from "react";
import NextImage from "next/image";
import { ShieldCheck, CheckCircle2 } from "lucide-react";
import { NAMRAH_TRADING, GULF_NAMRAH_TRANSPORT } from "@/lib/constants";

export const CredentialsSection = () => {
  return (
    <section className="py-12 md:py-24 px-6 bg-dark-surface/50 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Legal & Compliance</p>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight text-white mb-6">
            Verified Saudi <span className="text-gold-gradient">Credentials</span>
          </h2>
          <p className="text-foreground/60 text-sm md:text-base max-w-2xl mx-auto">
            We operate fully licensed trading and logistics entities in the Kingdom of Saudi Arabia, adhering to the highest standards of corporate governance and Ministry of Commerce regulations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Namrah Trading Co. */}
          <div className="glass-surface p-8 rounded-none border border-white/5 relative">
            <div className="absolute top-6 right-6 text-gold/20">
              <ShieldCheck size={48} />
            </div>
            <h3 className="font-display font-bold text-2xl text-white mb-2">Namrah Trading Co.</h3>
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-8">شركة نمره للتجارة</p>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Commercial Registration</span>
                <span className="text-white font-mono">{NAMRAH_TRADING.crNumber}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Unified National Number</span>
                <span className="text-white font-mono">{NAMRAH_TRADING.unifiedNationalNumber}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">VAT Number</span>
                <span className="text-white font-mono">{NAMRAH_TRADING.vatNumber}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Registered Capital</span>
                <span className="text-white font-mono">{NAMRAH_TRADING.registeredCapital}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-white/50">License Type</span>
                <span className="text-white">Trading</span>
              </div>
            </div>
          </div>

          {/* Gulf Namrah Transport Co. */}
          <div className="glass-surface p-8 rounded-none border border-white/5 relative">
            <div className="absolute top-6 right-6 text-gold/20">
              <ShieldCheck size={48} />
            </div>
            <h3 className="font-display font-bold text-2xl text-white mb-2">Gulf Namrah Transport Co.</h3>
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-8">شركة نمرة الخليجية للنقليات</p>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Unified National Number</span>
                <span className="text-white font-mono">{GULF_NAMRAH_TRANSPORT.unifiedNationalNumber}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Registration Date</span>
                <span className="text-white font-mono">05/11/2024</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-white/50">License Type</span>
                <span className="text-white">Transport & Logistics</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 bg-background/50 p-8 rounded-none border border-white/5">
          <div className="text-center md:text-left flex flex-col items-center md:items-start gap-4">
            <NextImage 
              src="/assets/mc-verification-qr.png" 
              alt={`Ministry of Commerce Verification QR for CR ${NAMRAH_TRADING.crNumber}`} 
              width={128}
              height={128}
              className="rounded-none bg-white p-2 object-contain"
            />
            <p className="text-xs text-white/50 max-w-[200px]">
              Scan to verify Namrah Trading directly with the Saudi Ministry of Commerce — CR {NAMRAH_TRADING.crNumber}
            </p>
          </div>
          
          <div className="flex-1 w-full">
            <p className="font-bold text-white mb-6 uppercase tracking-widest text-sm text-center md:text-left">Registered With:</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
              {[
                "Ministry of Commerce",
                "ZATCA",
                "GOSI",
                "MHRSD",
                "MISA",
                "REGA",
                "TGA",
                "Qiwa"
              ].map((plat) => (
                <div key={plat} className="flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-white/10 text-xs text-white/70 font-mono">
                  <CheckCircle2 size={12} className="text-gold" />
                  {plat}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
