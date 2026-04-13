"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export const Footer = () => (
  <footer className="py-20 px-6 border-t border-white/5 bg-dark-surface">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-16">
        <div>
          <h2 className="font-display font-bold text-2xl mb-4">NMRAH <span className="text-gold">TRADING</span></h2>
          <p className="text-foreground/30 text-xs">Official Executive Trading LLC • Dubai • Riyadh</p>
        </div>
        <div className="flex gap-10 text-sm font-medium text-foreground/50">
          <Link href="#services">Services</Link>
          <Link href="#inventory">Inventory</Link>
          <Link href="#process">Process</Link>
          <Link href="#contact">Contact</Link>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12">
        <p className="text-foreground/20 text-xs italic">© 2025 Nmrah Trading LLC. Precision Sourcing and Logistics Management.</p>
      </div>
    </div>
  </footer>
);
