"use client";

import React, { useState } from "react";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const NAV_LINKS = [
  { name: 'About', href: '/about' },
  { 
    name: 'Fleet & Equipment', 
    href: '/fleet-and-equipment',
    dropdown: [
      { name: 'Leasing', href: '/fleet-and-equipment/leasing' },
      { name: 'Rental', href: '/fleet-and-equipment/rental' },
      { name: 'Buy & Sell', href: '/fleet-and-equipment/buy-and-sell' },
      { name: 'Passenger Cars', href: '/fleet-and-equipment/passenger-cars' },
      { name: 'SUVs & 4x4', href: '/fleet-and-equipment/suvs-and-4x4' },
      { name: 'Pickups & Trucks', href: '/fleet-and-equipment/pickups-and-trucks' },
      { name: 'Heavy Trailers', href: '/fleet-and-equipment/heavy-trailers' },
      { name: 'Heavy Machinery', href: '/fleet-and-equipment/heavy-machinery' },
      { name: 'Delivery Bikes', href: '/fleet-and-equipment/delivery-bikes' },
    ]
  },
  {
    name: 'Investment Services',
    href: '/investment-services',
    dropdown: [
      { name: 'Buy Existing Business', href: '/investment-services/buy-existing-business' },
      { name: 'Sell Your Business', href: '/investment-services/sell-your-business' },
      { name: 'Foreign Investor Services', href: '/investment-services/foreign-investor-services' },
      { name: 'Business Opportunities', href: '/investment-services/business-opportunities' },
      { name: 'Property Investment', href: '/investment-services/property-investment' },
      { name: 'Commercial Real Estate', href: '/investment-services/commercial-real-estate' },
    ]
  },
  {
    name: 'Industries',
    href: '/industries',
    dropdown: [
      { name: 'Construction', href: '/industries/construction' },
      { name: 'Logistics & Delivery', href: '/industries/logistics-and-delivery' },
      { name: 'Oil, Gas & Industrial', href: '/industries/oil-gas-and-industrial' },
      { name: 'Government', href: '/industries/government' },
      { name: 'Events & Hospitality', href: '/industries/events-and-hospitality' },
      { name: 'Foreign Businesses', href: '/industries/foreign-businesses' },
    ]
  },
  { name: 'Credentials', href: '/credentials' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export const GlassNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <nav className="fixed top-0 w-full z-[100] bg-black/90 border-b border-white/10 backdrop-blur-md px-4 md:px-12 py-3 xl:py-4">
      <div 
        className="max-w-[1400px] mx-auto flex flex-col xl:gap-3 !overflow-visible"
      >
        {/* Top Row: Logo & Desktop Tools OR Mobile Hamburger */}
        <div className="flex items-center justify-between w-full">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 font-display font-black text-sm sm:text-lg md:text-xl tracking-tighter text-foreground hover:text-gold transition-colors whitespace-nowrap uppercase min-w-0 flex-shrink pr-4">
            <img src="/assets/logo.png" alt="Namrah Trading Logo" className="h-5 sm:h-7 w-auto object-contain flex-shrink-0" />
            <span className="truncate">NAMRAH <span className="text-gold">TRADING</span> <span className="hidden sm:inline">LLC</span></span>
          </Link>

          {/* Desktop Right Tools */}
          <div className="hidden xl:flex items-center gap-6">
            <span className="text-xs font-bold text-white/50 cursor-pointer hover:text-white transition-colors">EN / العربية</span>
            <a 
              href="https://wa.me/966503022438"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 btn-premium-solid px-4 py-2 font-display font-bold text-xs hover:bg-gold-light transition-all active:scale-95"
            >
              <Phone size={16} />
              <span>+966 50 302 2438</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="xl:hidden flex items-center gap-2 sm:gap-4 flex-shrink-0 relative z-10">
            <a href="https://wa.me/966503022438" className="text-gold p-2 hover:text-white transition-colors">
              <Phone size={20} />
            </a>
            <button className="text-foreground p-2 hover:text-gold transition-colors cursor-pointer" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Desktop Second Row: Navigation Links */}
        <div className="hidden xl:flex items-center justify-start gap-6 2xl:gap-8 border-t border-white/5 pt-3 mt-1 text-[11px] 2xl:text-xs font-bold tracking-widest text-white/90 uppercase">
          {NAV_LINKS.map((link) => (
            <div key={link.name} className="relative group">
              <Link 
                href={link.href}
                className={clsx(
                  "flex items-center gap-1 hover:text-gold transition-colors py-2",
                  pathname === link.href || pathname.startsWith(link.href + '/') ? "text-gold" : ""
                )}
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} className="opacity-50 group-hover:rotate-180 transition-transform duration-200" />}
              </Link>
              
              {link.dropdown && (
                <div className="absolute top-full left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200">
                  <div className="glass-surface bg-black border border-white/10 rounded-none p-3 min-w-[240px] flex flex-col gap-1 shadow-[0_25px_60px_rgba(0,0,0,0.95)]">
                    {link.dropdown.map((subItem) => (
                      <Link 
                        key={subItem.name}
                        href={subItem.href}
                        className={clsx(
                          "px-4 py-2 rounded-none hover:bg-white/5 transition-colors text-xs font-bold uppercase tracking-wider",
                          pathname === subItem.href ? "text-gold bg-white/5" : "text-white/80"
                        )}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div 
          className="xl:hidden mt-4 glass-surface bg-black border border-white/10 rounded-none overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] origin-top"
        >
          <div className="p-6 flex flex-col gap-4 font-display max-h-[70vh] overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <div key={link.name} className="flex flex-col border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <Link 
                    href={link.href} 
                    onClick={() => !link.dropdown && setIsOpen(false)}
                    className={clsx(
                      "text-lg font-bold uppercase tracking-wider",
                      pathname === link.href ? "text-gold" : "text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <button onClick={() => toggleDropdown(link.name)} className="p-2 -mr-2 text-white/50">
                      <ChevronDown size={20} className={clsx("transition-transform", openDropdown === link.name ? "rotate-180" : "")} />
                    </button>
                  )}
                </div>
                
                {link.dropdown && openDropdown === link.name && (
                  <div 
                    className="flex flex-col gap-3 mt-4 pl-4 border-l border-white/20"
                  >
                    {link.dropdown.map((subItem) => (
                      <Link 
                        key={subItem.name}
                        href={subItem.href}
                        onClick={() => setIsOpen(false)}
                        className={clsx(
                          "text-sm font-semibold uppercase tracking-wider",
                          pathname === subItem.href ? "text-gold" : "text-white/70"
                        )}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="flex items-center justify-between pt-4">
              <span className="text-sm font-bold text-white/50 uppercase tracking-wider">Language</span>
              <span className="text-sm font-bold text-white cursor-pointer uppercase tracking-wider">English / العربية</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
