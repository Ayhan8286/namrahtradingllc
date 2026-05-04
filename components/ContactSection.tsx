"use client";

import React from "react";
import { Mail, MessageCircle, Package, ShieldCheck } from "lucide-react";

export const ContactSection = () => {
  const [fullName, setFullName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [serviceInterest, setServiceInterest] = React.useState("");
  const [inquiryValue, setInquiryValue] = React.useState("");

  const handleInitiateSourcing = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Hello Namrah Trading LLC,\n\nI am interested in a quote for industrial assets.\n\n*Details:*\n- *Name:* ${fullName}\n- *Company:* ${company}\n- *Email:* ${email}\n- *Phone:* ${phone}\n- *Service:* ${serviceInterest}\n- *Requirement:* ${inquiryValue}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/966503022438?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="py-12 md:py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto glass-surface rounded-[40px] overflow-hidden grid grid-cols-1 lg:grid-cols-5 shadow-2xl">
        <div className="lg:col-span-2 bg-gold p-8 md:p-16 flex flex-col justify-between text-background">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6">Start Your Sourcing Journey</h2>
            <p className="font-bold opacity-70 mb-12">Precision procurement for the industrial Middle East.</p>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <ShieldCheck size={20} className="mt-1" /> 
                <div className="flex flex-col text-sm leading-relaxed">
                  <span className="font-bold text-white mb-1">Headquarters</span>
                  <span>2829 Al Madinah Al Munawarah Road</span>
                  <span>Al Faisaliyah District, Riyadh 12891</span>
                  <span>Kingdom of Saudi Arabia</span>
                  <span className="text-white/60 mt-1">Short Address: REFA2829</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Mail size={20} /> <span>shahzad@namrahtrading.com</span>
              </div>
            </div>
          </div>
          <div className="mt-12 flex items-center gap-6">
            <div className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center">
              <MessageCircle size={20} />
            </div>
            <a 
              href="https://wa.me/966503022438"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold underline cursor-pointer hover:text-white transition-colors"
            >
              Live WhatsApp Support
            </a>
          </div>
        </div>
        <div className="lg:col-span-3 p-8 md:p-16 bg-background/20">
          <form className="space-y-8" onSubmit={handleInitiateSourcing}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-bold text-gold uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all" 
                  placeholder="Mohammed Al-Rashid" 
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-gold uppercase tracking-widest">Company</label>
                <input 
                  type="text" 
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all" 
                  placeholder="Global Logistics LLC" 
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-gold uppercase tracking-widest">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all" 
                  placeholder="mohammed@company.com" 
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-gold uppercase tracking-widest">Phone Number</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all" 
                  placeholder="+966 50 000 0000" 
                  required
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-xs font-bold text-gold uppercase tracking-widest">Service Interest</label>
              <select 
                value={serviceInterest}
                onChange={(e) => setServiceInterest(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all appearance-none text-white/60"
                required
              >
                <option value="" disabled className="bg-background">Select a service...</option>
                <option value="Fleet Leasing" className="bg-background">Fleet Leasing</option>
                <option value="Fleet Rental" className="bg-background">Fleet Rental</option>
                <option value="Buy & Sell Vehicles" className="bg-background">Buy & Sell Vehicles</option>
                <option value="Heavy Machinery" className="bg-background">Heavy Machinery</option>
                <option value="MISA Investment Advisory" className="bg-background">MISA Investment Advisory</option>
                <option value="Real Estate Advisory" className="bg-background">Real Estate Advisory</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-gold uppercase tracking-widest">Requirement</label>
              <textarea 
                value={inquiryValue}
                onChange={(e) => setInquiryValue(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all h-32 resize-none" 
                placeholder="Fleet quantities, brand preferences, or custom industrial specs..." 
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-gold text-background py-5 rounded-xl font-display font-extrabold text-lg uppercase tracking-widest hover:bg-gold-light transition-all shadow-[0_20px_40px_rgba(201,168,76,0.15)] cursor-pointer"
            >
              Initiate Sourcing
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

