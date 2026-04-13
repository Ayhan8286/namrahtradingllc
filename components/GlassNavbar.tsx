"use client";

import React from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export const GlassNavbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-[100] px-6 py-4">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto glass-surface rounded-2xl px-6 md:px-8 py-3 flex items-center justify-between"
      >
        <Link href="/" className="font-display font-bold text-xl tracking-tight text-foreground hover:text-gold transition-colors">
          NMRAH <span className="text-gold">TRADING</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-foreground/70">
          <button onClick={() => scrollTo("services")} className="hover:text-gold transition-colors">Services</button>
          <button onClick={() => scrollTo("inventory")} className="hover:text-gold transition-colors">Inventory</button>
          <button onClick={() => scrollTo("process")} className="hover:text-gold transition-colors">Process</button>
          <button 
            onClick={() => scrollTo("contact")}
            className="bg-gold text-background px-5 py-2 rounded-lg font-display font-bold text-sm hover:bg-gold-light transition-all active:scale-95"
          >
            Get Quote
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-4 glass-surface rounded-2xl p-6 flex flex-col gap-6 font-display font-bold"
        >
          <button onClick={() => scrollTo("services")} className="text-left">Services</button>
          <button onClick={() => scrollTo("inventory")} className="text-left">Inventory</button>
          <button onClick={() => scrollTo("process")} className="text-left">Process</button>
          <button onClick={() => scrollTo("contact")} className="bg-gold text-background w-full py-3 rounded-lg">Get Quote</button>
        </motion.div>
      )}
    </nav>
  );
};
