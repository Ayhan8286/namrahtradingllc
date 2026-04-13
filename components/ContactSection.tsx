"use client";

import React from "react";
import { MessageCircle, Package, ShieldCheck } from "lucide-react";

export const ContactSection = ({ 
  inquiryValue, 
  setInquiryValue 
}: { 
  inquiryValue: string; 
  setInquiryValue: (val: string) => void;
}) => (
  <section id="contact" className="py-20 md:py-32 px-6 relative overflow-hidden">
    <div className="max-w-7xl mx-auto glass-surface rounded-[40px] overflow-hidden grid grid-cols-1 lg:grid-cols-5 shadow-2xl">
      <div className="lg:col-span-2 bg-gold p-12 md:p-16 flex flex-col justify-between text-background">
        <div>
          <h2 className="font-display font-extrabold text-4xl mb-6">Start Your Sourcing Journey</h2>
          <p className="font-bold opacity-70 mb-12">Precision procurement for the industrial Middle East.</p>
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <Package size={20} /> <span>Business Bay Hub, Dubai, UAE</span>
            </div>
            <div className="flex items-center gap-4">
              <ShieldCheck size={20} /> <span>Olaya District, Riyadh, KSA</span>
            </div>
          </div>
        </div>
        <div className="mt-12 flex items-center gap-6">
          <div className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center">
            <MessageCircle size={20} />
          </div>
          <a 
            href="https://wa.me/971501234567"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold underline cursor-pointer hover:text-white transition-colors"
          >
            Live WhatsApp Support
          </a>
        </div>
      </div>
      <div className="lg:col-span-3 p-12 md:p-16 bg-background/20">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-bold text-gold uppercase tracking-widest">Full Name</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all" placeholder="Mohammed Al-Rashid" />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-bold text-gold uppercase tracking-widest">Company</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all" placeholder="Global Logistics LLC" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-xs font-bold text-gold uppercase tracking-widest">Requirement</label>
            <textarea 
              value={inquiryValue}
              onChange={(e) => setInquiryValue(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all h-32 resize-none" 
              placeholder="Fleet quantities, brand preferences, or custom industrial specs..." 
            />
          </div>
          <button className="w-full bg-gold text-background py-5 rounded-xl font-display font-extrabold text-lg uppercase tracking-widest hover:bg-gold-light transition-all shadow-[0_20px_40px_rgba(201,168,76,0.15)]">
            Initiate Sourcing
          </button>
        </form>
      </div>
    </div>
  </section>
);
