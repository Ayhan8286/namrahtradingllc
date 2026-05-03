"use client";

import React from "react";
import NextImage from "next/image";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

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
          <div className="glass-surface p-8 rounded-3xl border border-white/5 relative">
            <div className="absolute top-6 right-6 text-gold/20">
              <ShieldCheck size={48} />
            </div>
            <h3 className="font-display font-bold text-2xl text-white mb-2">Namrah Trading Co.</h3>
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-8">شركة نمره للتجارة</p>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Commercial Registration</span>
                <span className="text-white font-mono">1009119360</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Unified National Number</span>
                <span className="text-white font-mono">7042155528</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">VAT Number</span>
                <span className="text-white font-mono">312602386700003</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Registered Capital</span>
                <span className="text-white font-mono">SAR 30,000,000</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-white/50">License Type</span>
                <span className="text-white">Trading</span>
              </div>
            </div>
          </div>

          {/* Gulf Namrah Transport Co. */}
          <div className="glass-surface p-8 rounded-3xl border border-white/5 relative">
            <div className="absolute top-6 right-6 text-gold/20">
              <ShieldCheck size={48} />
            </div>
            <h3 className="font-display font-bold text-2xl text-white mb-2">Gulf Namrah Transport Co.</h3>
            <p className="text-gold text-xs font-bold uppercase tracking-widest mb-8">شركة نمرة الخليجية للنقليات</p>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/50">Unified National Number</span>
                <span className="text-white font-mono">7042392998</span>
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

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 bg-background/50 p-8 rounded-3xl border border-white/5">
          <div className="text-center md:text-left flex flex-col items-center md:items-start gap-4">
            <NextImage 
              src="/assets/mc-verification-qr.png" 
              alt="Ministry of Commerce Verification QR" 
              width={128}
              height={128}
              className="rounded-xl bg-white p-2 object-contain"
            />
            <p className="text-xs text-white/50 max-w-[200px]">
              Scan to verify Namrah Trading directly with the Saudi Ministry of Commerce — CR 1009119360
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
                "Federation of Saudi Chambers",
                "SPL",
                "Saudi Business Center"
              ].map(body => (
                <div key={body} className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                  <CheckCircle2 size={14} className="text-gold" />
                  <span className="text-xs font-medium text-white/80">{body}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
