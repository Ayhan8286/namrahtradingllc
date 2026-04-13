"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export const HeroSection = () => {
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  const scrollToInventory = () => {
    const element = document.getElementById("inventory");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/971501234567", "_blank");
  };

  return (
    <section ref={scrollRef} className="relative min-h-screen w-full overflow-hidden flex items-center pt-24 pb-20 md:pb-32">
      {/* Parallax Background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <img 
          src="/assets/hero.png" 
          alt="Machinery Fleet" 
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p variants={itemVariants} className="font-display font-semibold text-gold tracking-[0.2em] text-xs uppercase mb-6">
            DUBAI & SAUDI ARABIA • OFFICIAL TRADING LLC
          </motion.p>
          <motion.h1 variants={itemVariants} className="font-display font-extrabold text-4xl sm:text-6xl md:text-[90px] leading-[0.9] tracking-tighter mb-8">
            GLOBAL <br />
            <span className="text-gold-gradient">TRADING & PROXY</span> <br />
            SOLUTIONS
          </motion.h1>
          <motion.p variants={itemVariants} className="text-foreground/60 text-lg md:text-xl max-w-xl leading-relaxed mb-12">
            Executive buy-sell trading and corporate proxy services for the GCC. Acquire, own, and operate assets under our established industrial license in the UAE and Saudi Arabia.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-6">
            <button 
              onClick={scrollToInventory}
              className="bg-gold text-background px-10 py-5 rounded-xl font-display font-extrabold text-lg flex items-center gap-2 hover:bg-gold-light transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_50px_rgba(201,168,76,0.3)] cursor-pointer"
            >
              Explore Inventory <ArrowRight size={20} />
            </button>
            <button 
              onClick={openWhatsApp}
              className="glass-surface px-10 py-5 rounded-xl font-display font-extrabold text-lg flex items-center gap-3 hover:bg-white/5 transition-all cursor-pointer"
            >
              <MessageCircle size={22} className="text-gold" /> WhatsApp Inquiry
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Ambient Blobs */}
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};
