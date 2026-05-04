"use client";

import React, { useRef } from "react";
import NextImage from "next/image";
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
    window.open("https://wa.me/966503022438", "_blank");
  };

  return (
    <section ref={scrollRef} className="relative min-h-[80vh] md:min-h-screen w-full overflow-hidden flex items-center pt-16 pb-12 md:pt-24 md:pb-32">
      {/* Parallax Background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <NextImage 
          src="/assets/hero.png" 
          alt="Machinery Fleet" 
          fill
          priority
          className="object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          variants={containerVariants}
          initial={false}
          animate="visible"
          className="max-w-4xl"
        >
          <motion.p variants={itemVariants} className="font-display font-semibold text-gold tracking-[0.2em] text-xs uppercase mb-6">
            RIYADH, SAUDI ARABIA • SAR 30M CAPITAL
          </motion.p>
          <motion.h1 variants={itemVariants} className="font-display font-extrabold text-[28px] sm:text-6xl md:text-[90px] leading-[1.1] md:leading-[0.9] tracking-tight md:tracking-tighter mb-4 md:mb-8 uppercase">
            Integrated <br />
            <span className="text-gold-gradient">Fleet & Investment</span> <br />
            Partner
          </motion.h1>
          <motion.p variants={itemVariants} className="text-foreground/60 text-sm md:text-xl max-w-xl leading-relaxed mb-8 md:mb-12">
            Saudi Arabia&apos;s vertically integrated partner for fleet leasing, heavy machinery trading, and MISA-licensed foreign investment advisory. Fully licensed across trading, transport, investment, and real estate.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 md:gap-6">
            <a 
              href="/contact"
              className="bg-gold text-background px-6 py-4 md:px-10 md:py-5 rounded-xl font-display font-extrabold text-sm md:text-lg flex items-center justify-center gap-2 hover:bg-gold-light transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_50px_rgba(201,168,76,0.3)] cursor-pointer"
            >
              Request a Quote <ArrowRight size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Ambient Blobs */}
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};
