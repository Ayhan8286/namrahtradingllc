"use client";

import React from "react";

// ── Modular Components ──
import { HeroSection } from "@/components/HeroSection";
import { StatCard } from "@/components/StatCard";
import { ServicesSection } from "@/components/ServicesSection";
import { InventorySection } from "@/components/InventorySection";
import { ProcessSection } from "@/components/ProcessSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";

export function HomeClient() {
  const [activeFilter, setActiveFilter] = React.useState("All");

  const handleFilterSelect = (cat: string) => {
    setActiveFilter(cat);
    const element = document.getElementById("inventory");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="bg-background">
      <HeroSection />
      
      {/* Stats Bar */}
      <section className="relative z-20 mt-6 md:mt-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCard label="Fleet Units" value="700+" />
          <StatCard label="Registered Capital" value="SAR 30M" />
          <StatCard label="Licensed Entities" value="2" />
          <StatCard label="Asset Categories" value="6" />
        </div>
      </section>

      <ServicesSection onFilterSelect={handleFilterSelect} />
      
      <InventorySection activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

      {/* Parallax Content Divider */}
      <section className="py-10 md:py-40 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 
            className="font-display font-extrabold text-3xl md:text-7xl mb-12"
          >
            Sourced for <br /> <span className="text-gold-gradient">The Infinite Road</span>
          </h2>
          <div className="gold-line mx-auto w-40" />
        </div>
      </section>

      <ProcessSection />
      
      <LeadershipSection />
      
      <CredentialsSection />
      
      <ContactSection />
    </main>
  );
}
