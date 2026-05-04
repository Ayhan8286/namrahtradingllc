import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const Footer = () => (
  <footer className="pt-16 pb-8 px-6 border-t border-white/5 bg-dark-surface mt-20 relative z-20">
    <div className="max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
        
        {/* Column 1: About */}
        <div>
          <h2 className="font-display font-bold text-xl mb-4 text-white uppercase tracking-tighter">
            NAMRAH <span className="text-gold">TRADING</span> LLC
          </h2>
          <p className="text-foreground/60 text-sm leading-relaxed mb-6">
            Saudi Arabia&apos;s integrated partner for corporate fleet leasing, equipment trading, and MISA-licensed foreign investment advisory.
          </p>
          <div className="flex items-start gap-3 text-sm text-foreground/60">
            <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
            <div className="leading-relaxed">
              <span className="block text-white font-medium mb-1">Registered Headquarters</span>
              2829 Al Madinah Al Munawarah Road<br />
              Al Faisaliyah District, Riyadh 12891<br />
              Kingdom of Saudi Arabia
            </div>
          </div>
        </div>

        {/* Column 2: Company */}
        <div>
          <h3 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-xs">Company</h3>
          <ul className="space-y-4 text-sm font-medium text-foreground/60">
            <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link href="/founder" className="hover:text-gold transition-colors">Founder & Leadership</Link></li>
            <li><Link href="/credentials" className="hover:text-gold transition-colors">Verified Credentials</Link></li>
            <li><Link href="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
            <li><Link href="/blog" className="hover:text-gold transition-colors">Industrial Blog</Link></li>
          </ul>
        </div>

        {/* Column 3: Fleet & Equipment */}
        <div>
          <h3 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-xs">Fleet & Equipment</h3>
          <ul className="space-y-4 text-sm font-medium text-foreground/60">
            <li><Link href="/fleet-and-equipment/leasing" className="hover:text-gold transition-colors">Corporate Fleet Leasing</Link></li>
            <li><Link href="/fleet-and-equipment/rental" className="hover:text-gold transition-colors">Short-Term Rental</Link></li>
            <li><Link href="/fleet-and-equipment/buy-and-sell" className="hover:text-gold transition-colors">Buy & Sell Assets</Link></li>
            <li><Link href="/fleet-and-equipment/passenger-cars" className="hover:text-gold transition-colors">Passenger Cars</Link></li>
            <li><Link href="/fleet-and-equipment/heavy-machinery" className="hover:text-gold transition-colors">Heavy Machinery</Link></li>
          </ul>
        </div>

        {/* Column 4: Investment Services */}
        <div>
          <h3 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-xs">Investment Services</h3>
          <ul className="space-y-4 text-sm font-medium text-foreground/60">
            <li><Link href="/investment-services/foreign-investor-services" className="hover:text-gold transition-colors">Foreign Investor (MISA)</Link></li>
            <li><Link href="/investment-services/property-investment" className="hover:text-gold transition-colors">Property Investment (REGA)</Link></li>
            <li><Link href="/investment-services/commercial-real-estate" className="hover:text-gold transition-colors">Commercial Real Estate</Link></li>
            <li><Link href="/industries/construction" className="hover:text-gold transition-colors">Construction Solutions</Link></li>
            <li><Link href="/industries/oil-gas-and-industrial" className="hover:text-gold transition-colors">Oil & Gas Logistics</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h3 className="font-display font-bold text-white mb-6 uppercase tracking-widest text-xs">Contact & Hours</h3>
          <ul className="space-y-4 text-sm font-medium text-foreground/60">
            <li>
              <a href="mailto:shahzad@namrahtrading.com" className="flex items-center gap-3 hover:text-gold transition-colors">
                <Mail size={16} className="text-gold" />
                shahzad@namrahtrading.com
              </a>
            </li>
            <li>
              <a href="https://wa.me/966503022438" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold transition-colors">
                <Phone size={16} className="text-gold" />
                +966 50 302 2438
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={16} className="text-gold mt-0.5" />
              <div>
                Sunday - Thursday<br />
                8:00 AM - 6:00 PM (AST)
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Strip */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-6 border-t border-white/10 pt-8 text-xs text-foreground/40 text-center lg:text-left">
        <div className="flex flex-col gap-2">
          <p>
            <span className="text-white/80 font-medium">Namrah Trading Co.</span> — CR 1009119360 | VAT 312602386700003 | Capital SAR 30,000,000
          </p>
          <p>
            <span className="text-white/80 font-medium">Gulf Namrah Transport Co.</span> — Unified No. 7042392998
          </p>
        </div>
        <div className="flex flex-col lg:items-end gap-2">
          <div className="flex gap-4 mb-2 lg:mb-0">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
          <p>© {new Date().getFullYear()} Namrah Trading LLC. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
);
