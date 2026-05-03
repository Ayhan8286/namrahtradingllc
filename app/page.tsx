"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

// ── Modular Components ──
import { GlassNavbar } from "@/components/GlassNavbar";
import { HeroSection } from "@/components/HeroSection";
import { StatCard } from "@/components/StatCard";
import { ServicesSection } from "@/components/ServicesSection";
import { InventorySection } from "@/components/InventorySection";
import { ProcessSection } from "@/components/ProcessSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [inquiryText, setInquiryText] = React.useState("");

  const handleFilterSelect = (cat: string) => {
    // Native framework-independent filtering fallback
    setTimeout(() => {
      const btn = document.querySelector(`.inventory-filter-btn[data-filter="${cat}"]`) as HTMLButtonElement;
      if (btn) btn.click();
    }, 100);
    const element = document.getElementById("inventory");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleInquire = (itemName: string, category: string) => {
    setInquiryText(`Interested in: ${itemName} (${category}) - Please provide details on pricing and timeline.`);
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <GlassNavbar />
      <HeroSection />
      
      {/* Stats Bar */}
      <section className="relative z-20 mt-6 md:mt-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard label="Fleet Units" value="700+" delay={0.1} />
          <StatCard label="Registered Capital" value="SAR 30M" delay={0.2} />
          <StatCard label="Licensed Entities" value="2" delay={0.3} />
          <StatCard label="Asset Categories" value="6" delay={0.4} />
        </div>
      </section>

      <ServicesSection onFilterSelect={handleFilterSelect} />
      
      <InventorySection />

      {/* Parallax Content Divider */}
      <section className="py-10 md:py-40 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="font-display font-extrabold text-3xl md:text-7xl mb-12"
          >
            Sourced for <br /> <span className="text-gold-gradient">The Infinite Road</span>
          </motion.h2>
          <div className="gold-line mx-auto w-40" />
        </div>
      </section>

      <ProcessSection />
      
      <LeadershipSection />
      
      <CredentialsSection />
      
      <ContactSection 
        inquiryValue={inquiryText} 
        setInquiryValue={setInquiryText} 
      />
      
      <Footer />

      {/* Persistent WhatsApp Trigger */}
      <motion.a 
        href="https://wa.me/966503022438"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-10 right-10 z-[200] w-16 h-16 bg-gold rounded-full shadow-[0_0_30px_rgba(201,168,76,0.3)] flex items-center justify-center text-background"
      >
        <MessageCircle size={28} />
      </motion.a>
    </main>
  );
}
