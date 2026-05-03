"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export const Footer = () => (
  <footer className="py-12 md:py-20 px-6 border-t border-white/5 bg-dark-surface">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-16">
        <div>
          <h2 className="font-display font-bold text-2xl mb-1 text-white uppercase tracking-tighter">
            NAMRAH <span className="text-gold">TRADING</span> CO.
          </h2>
          <h2 className="font-display font-bold text-lg mb-6 text-white/70 uppercase tracking-tighter">
            & GULF NAMRAH TRANSPORT CO.
          </h2>
          <div className="text-foreground/40 text-xs leading-relaxed space-y-1">
            <p className="text-white font-bold mb-2 uppercase tracking-widest text-[10px]">Registered Headquarters</p>
            <p>2829 Al Madinah Al Munawarah Road</p>
            <p>Al Faisaliyah District, Riyadh 12891</p>
            <p>Kingdom of Saudi Arabia</p>
            <div className="h-4"></div>
            <p>CR Number: 1009119360</p>
            <p>VAT Number: 312602386700003</p>
            <p>Registered Capital: SAR 30,000,000</p>
            <div className="h-4"></div>
            <p className="select-all font-mono text-gold/80">shahzad@namrahtrading.com • +966 50 302 2438</p>
          </div>
        </div>
        <div className="flex gap-10 text-sm font-medium text-foreground/50">
          <Link href="#services">Services</Link>
          <Link href="#inventory">Inventory</Link>
          <Link href="#process">Process</Link>
          <Link href="#contact">Contact</Link>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12">
        <p className="text-foreground/20 text-xs italic">© 2024 Namrah Trading LLC. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
