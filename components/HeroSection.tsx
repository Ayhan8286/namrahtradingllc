"use client";

import React from "react";
import NextImage from "next/image";
import { ArrowRight } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] md:min-h-screen w-full overflow-hidden flex items-center pt-16 pb-12 md:pt-24 md:pb-32">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <NextImage 
          src="/assets/hero.png" 
          alt="Machinery Fleet" 
          fill
          priority
          className="object-cover scale-100 object-center"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-0 w-full border-l border-r border-white/10">
        <div className="max-w-4xl px-6 md:px-12 py-16">
          <p className="font-display font-bold text-gold tracking-[0.25em] md:tracking-[0.35em] text-[10px] md:text-xs uppercase mb-6">
            RIYADH, SAUDI ARABIA • SAR 30M CAPITAL
          </p>
          
          <h1 className="font-display font-black text-[32px] sm:text-5xl md:text-[80px] lg:text-[96px] leading-[1.05] md:leading-[0.95] tracking-tighter mb-6 md:mb-10 uppercase">
            Integrated <br />
            <span className="text-gold-gradient">Fleet & Investment</span> <br />
            Partner
          </h1>

          <p className="text-foreground/70 text-sm md:text-xl max-w-2xl leading-relaxed mb-8 md:mb-12 font-light">
            Saudi Arabia&apos;s vertically integrated partner for fleet leasing, heavy machinery trading, and MISA-licensed foreign investment advisory. Fully licensed across trading, transport, investment, and real estate.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 md:gap-6">
            <a 
              href="/contact"
              className="btn-premium-solid px-6 py-4 md:px-10 md:py-5 text-sm md:text-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              Request a Quote <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Ambient Blobs */}
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};
